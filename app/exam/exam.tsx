"use client";

import { QuestionMedia } from "@/components/question-media";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  FlaskConical,
  Check,
  Pause,
  Play,
  Timer,
} from "lucide-react";
import { ThemeToggle } from "@/components/appearance";
import type { ExamPaper } from "@/lib/exam-papers";

const Comparison = lazy(() => import("./comparison"));

const duration = 120 * 60_000;
type Attempt = {
  minutes?: number;
  path: string;
  answers: Record<string, string>;
  clock:
    | { state: "running"; until: number }
    | { state: "paused" | "finished"; left: number };
};

function remaining(clock: Attempt["clock"]) {
  return clock.state === "running"
    ? Math.max(0, clock.until - Date.now())
    : clock.left;
}

function format(ms: number) {
  const seconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  return [Math.floor(minutes / 60), minutes % 60, seconds % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

function Clock({ left }: { left: number }) {
  return (
    <span className="exam-clock" role="timer">
      <Timer size={20} aria-hidden="true" />
      <strong>{format(left)}</strong>
    </span>
  );
}

function Overlay({
  paused,
  left,
  onReturn,
  onFinish,
}: {
  paused: boolean;
  left: number;
  onReturn: () => void;
  onFinish: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      className="exam-dialog"
      ref={dialog}
      aria-labelledby="exam-interrupt"
      onCancel={(event) => {
        event.preventDefault();
        if (!paused) onReturn();
      }}
    >
      <h2 id="exam-interrupt">{paused ? "Exam paused" : "Finish exam?"}</h2>
      {paused ? (
        <Clock left={left} />
      ) : (
        <p>
          Your answers will be locked. You can compare them with the worked
          solutions after finishing.
        </p>
      )}
      <div className="exam-actions">
        <button className="primary-btn" onClick={onReturn}>
          {paused && <Play size={16} />}
          {paused ? "Resume exam" : "Keep working"}
        </button>
        {!paused && (
          <button className="secondary-btn" onClick={onFinish}>
            Finish exam
          </button>
        )}
      </div>
    </dialog>
  );
}

export default function Exam({ papers }: { papers: ExamPaper[] }) {
  const key = "qb:" + papers[0].subject.slice(1) + ":attempt:v1";
  const initial = useSearchParams().get("subject");
  const [minutes, setMinutes] = useState(120);
  const [selected, select] = useState(
    papers.find((item) => item.path === `/${initial}`)?.path ?? papers[0].path,
  );
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [review, setReview] = useState(false);
  const [ready, setReady] = useState(false);
  const [left, setLeft] = useState(duration);
  const [confirming, setConfirming] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const paper =
    papers.find((item) => item.path === (attempt?.path ?? selected)) ??
    papers[0];
  const clock = attempt?.clock;
  const paused = clock?.state === "paused";
  const finished = clock?.state === "finished";

  useEffect(() => {
    try {
      const saved: Attempt | null = JSON.parse(
        sessionStorage.getItem(key) ?? "null",
      );
      if (
        saved &&
        papers.some((p) => p.path === saved.path) &&
        saved.answers &&
        typeof saved.answers === "object" &&
        !Array.isArray(saved.answers) &&
        Object.values(saved.answers).every((v) => typeof v === "string") &&
        saved.clock &&
        ["running", "paused", "finished"].includes(saved.clock.state)
      ) {
        const time = remaining(saved.clock);
        if (Number.isFinite(time) && time >= 0 && time <= duration) {
          setAttempt(
            time ? saved : { ...saved, clock: { state: "finished", left: 0 } },
          );
          setLeft(time);
          select(saved.path);
        }
      }
    } catch {
      setStorageError(true);
    }
    setReady(true);
  }, [papers, key]);

  const persist = useCallback((next: Attempt | null) => {
    try {
      if (next) sessionStorage.setItem(key, JSON.stringify(next));
      else sessionStorage.removeItem(key);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [key]);

  function save(next: Attempt | null) {
    setAttempt(next);
    if (next?.clock.state !== "finished") persist(next);
  }

  // Keep expired attempts locked even if the system clock changes before a reload.
  useEffect(() => {
    if (attempt?.clock.state === "finished") persist(attempt);
  }, [attempt, persist]);

  useEffect(() => {
    if (clock?.state !== "running") return;
    function tick() {
      const time = remaining(clock!);
      setLeft(time);
      if (!time) {
        setConfirming(false);
        setAttempt(
          (current) =>
            current && { ...current, clock: { state: "finished", left: 0 } },
        );
        window.scrollTo(0, 0);
      }
    }
    tick();
    const interval = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", tick);
    };
  }, [clock]);

  function start() {
    setLeft(minutes * 60000);
    save({
      minutes,
      path: selected,
      answers: {},
      clock: { state: "running", until: Date.now() + minutes * 60000 },
    });
    window.scrollTo(0, 0);
  }

  function stop(pause: boolean) {
    if (!attempt) return;
    const time = remaining(attempt.clock);
    setConfirming(false);
    setLeft(time);
    save({
      ...attempt,
      clock: { state: pause && time ? "paused" : "finished", left: time },
    });
    if (!pause || !time) window.scrollTo(0, 0);
  }

  if (!ready) return <main className="loading-screen">Loading papers…</main>;
  const answered = Object.values(attempt?.answers ?? {}).filter((value) =>
    value.trim(),
  ).length;
  const warning = storageError && (
    <p role="alert">
      Browser storage is unavailable. Keep this page open to retain your
      answers.
    </p>
  );

  if (!attempt || finished)
    return (
      <main className={attempt ? "exam-lobby exam-result" : "exam-lobby"}>
        <header>
          <Link className="back-link" href={paper.subject}>
            <ArrowLeft size={16} /> Question bank
          </Link>
          <ThemeToggle />
        </header>
        <section className="bank-header">
          <div className="welcome-row">
            <h1>
              {!attempt ? "Exam mode" : left ? "Exam finished" : "Time’s up"}
              <span className="brand-dot">.</span>
            </h1>
            <div className="landscape" aria-hidden="true" />
          </div>
          <div className="exam-setup">
            {attempt ? (
              <>
                <h2>{paper.name} · Review</h2>
                <div
                  className="result-tabs"
                  role="tablist"
                  aria-label="Exam results"
                >
                  {["Summary", "Solution vs your answer"].map(
                    (label, index) => {
                      const active = review === Boolean(index);
                      return (
                        <button
                          key={label}
                          id={`result-tab-${index}`}
                          role="tab"
                          aria-controls={`result-panel-${index}`}
                          aria-selected={active}
                          tabIndex={active ? 0 : -1}
                          onClick={() => setReview(Boolean(index))}
                          onKeyDown={(event) => {
                            if (
                              ![
                                "ArrowLeft",
                                "ArrowRight",
                                "Home",
                                "End",
                              ].includes(event.key)
                            )
                              return;
                            event.preventDefault();
                            const next =
                              event.key === "Home"
                                ? 0
                                : event.key === "End"
                                  ? 1
                                  : 1 - index;
                            setReview(Boolean(next));
                            document
                              .getElementById(`result-tab-${next}`)
                              ?.focus();
                          }}
                        >
                          {label}
                        </button>
                      );
                    },
                  )}
                </div>
                <section
                  role="tabpanel"
                  id="result-panel-0"
                  aria-labelledby="result-tab-0"
                  hidden={review}
                  tabIndex={0}
                >
                  <p role="status">
                    Your paper is locked. You answered {answered} of{" "}
                    {paper.groups.flatMap((group) => group.parts).length} parts.
                  </p>
                  <p>
                    Choosing another paper or closing this tab clears these
                    answers.
                  </p>
                  <div className="exam-actions">
                    <button
                      className="secondary-btn"
                      onClick={() => {
                        if (
                          window.confirm(
                            "Clear these answers and choose another paper?",
                          )
                        ) {
                          setReview(false);
                          save(null);
                        }
                      }}
                    >
                      Choose another paper
                    </button>
                  </div>
                </section>
                <section
                  role="tabpanel"
                  id="result-panel-1"
                  aria-labelledby="result-tab-1"
                  hidden={!review}
                >
                  {review && (
                    <Suspense
                      fallback={<p role="status">Loading solutions…</p>}
                    >
                      <Comparison paper={paper} answers={attempt.answers} />
                    </Suspense>
                  )}
                </section>
              </>
            ) : (
              <>
                <h2>{paper.title} · Choose a paper</h2>
                <p>{paper.selection
                  ? "Practice selection · " + paper.groups.flatMap(group => group.parts).length + " parts in original question order."
                  : "50 marks · 5 questions with internal choices"}</p>
                <fieldset className="paper-options">
                  <legend className="visually-hidden">Exam paper</legend>
                  {papers.map((item) => {
                    return (
                      <label key={item.path}>
                        <FlaskConical aria-hidden="true" size={23} />
                        {item.name}
                        <input
                          type="radio"
                          name="paper"
                          checked={selected === item.path}
                          onChange={() => select(item.path)}
                        />
                      </label>
                    );
                  })}
                </fieldset>
                <label className="duration">
                  Time limit
                  <select
                    value={minutes}
                    onChange={(e) => setMinutes(Number(e.target.value))}
                  >
                    <option value={120}>2 hours (full exam)</option>
                    <option value={60}>1 hour</option>
                    <option value={30}>30 minutes</option>
                  </select>
                </label>
                <p>
                  Type your answers under the parts you choose. Pause to hide the paper and
                  stop the clock. Answers lock when you finish or time runs out.
                </p>
                <p>
                  Drafts stay in this tab. Refreshing keeps the timer running
                  unless paused.
                </p>
                <button className="primary-btn" onClick={start}>
                  Start exam <ArrowRight size={17} />
                </button>
              </>
            )}
            {warning}
          </div>
        </section>
      </main>
    );

  return (
    <>
      <main className="exam-view" inert={paused || confirming}>
        <header className="exam-bar">
          <div>
            <Clock left={left} />
            <button className="secondary-btn" onClick={() => stop(true)}>
              <Pause size={16} />
              Pause
            </button>
            <button className="primary-btn" onClick={() => setConfirming(true)}>
              Finish
            </button>
          </div>
        </header>
        <article className="exam-sheet">
          <header>
            <h1>{paper.name}</h1>
            <p>{paper.selection ? "Practice selection · Original numbering" : paper.scheme}</p>
            <div>
              <span>
                Time allowed{" "}
                <b>
                  {attempt.minutes === 30
                    ? "30 minutes"
                    : attempt.minutes === 60
                      ? "1 hour"
                      : "2 hours"}
                </b>
              </span>
              <span>
                {paper.selection ? paper.scheme : <>Maximum marks <b>50</b></>}
              </span>
            </div>
          </header>
          <p>
            {paper.selection ? "Follow the instructions for each group. Numbering gaps indicate omitted material." : "Follow the choices under each question. Show your working and label diagrams."}
          </p>
          {warning}
          {paper.groups.map((group) => (
            <section key={group.ref}>
              <h2>
                {group.ref} <span>{group.instruction}</span>
                {!paper.selection && <b>10 marks</b>}
              </h2>
              {group.parts.map((part) => {
                const ref = group.ref + part.label;
                return (
                  <div className="exam-part" key={ref}>
                    <label htmlFor={ref}>
                      <b>{part.label}</b>
                      <span>{part.title}</span>
                      {part.marks && <strong>{part.marks}</strong>}
                    </label>
                    <QuestionMedia item={part} />
                    <textarea
                      id={ref}
                      aria-label={"Answer " + ref}
                      rows={3}
                      placeholder="Type your answer or working…"
                      spellCheck={false}
                      value={attempt.answers[ref] ?? ""}
                      onChange={(event) => {
                        if (
                          attempt.clock.state !== "running" ||
                          !remaining(attempt.clock)
                        )
                          return;
                        save({
                          ...attempt,
                          answers: {
                            ...attempt.answers,
                            [ref]: event.target.value,
                          },
                        });
                      }}
                    />
                  </div>
                );
              })}
            </section>
          ))}
          <footer>
            <Check size={16} />
            End of paper
          </footer>
        </article>
      </main>
      {(paused || confirming) && (
        <Overlay
          paused={paused}
          left={left}
          onFinish={() => stop(false)}
          onReturn={() => {
            if (paused)
              save({
                ...attempt,
                clock: { state: "running", until: Date.now() + left },
              });
            setConfirming(false);
          }}
        />
      )}
    </>
  );
}
