"use client";

import { QuestionMedia } from "@/components/question-media";
import { lazy, Suspense } from "react";
import { Progress, SaveButton } from "@/components/study";
const SolutionSteps = lazy(() =>
  import("@/components/solution-steps").then((m) => ({
    default: m.SolutionSteps,
  })),
);
import { ThemeToggle } from "@/components/appearance";
import {
  bankId,
  subjectForQuestion,
  subjectQuestions,
  savePaperStatus,
  toggleBookmark,
} from "@/lib/papers";
import Link from "next/link";
import {
  filterQuestions,
  filterSuffix,
  readFilters,
} from "@/lib/question-filters";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import {
  getShortTitle,
  STATUS_LABEL,
  type Question,
  type Status,
} from "@/lib/questions";
import { ArrowLeft, Check, Circle, CircleDashed, ChevronLeft, ChevronRight, Search } from "lucide-react";

const statusIcons = { solved: Check, attempted: CircleDashed, unsolved: Circle };

function sidebarSource(source: string | null, unit: string) {
  const prefix = unit + " · ";
  return source?.startsWith(prefix) ? source.slice(prefix.length) : source;
}

export default function QuestionPage() {
  const id = bankId(useParams<{ id: string }>().id);
  const params = useSearchParams();
  const filters = readFilters(params, id.startsWith("ep-") ? "/physics" : "");
  const back = filterSuffix(filters);
  const ids = [...new Set(params.get("set")?.split(",").slice(0, 5) ?? [])];
  const practice = ids.includes(id);
  const suffix = practice
    ? back + (back ? "&" : "?") + "set=" + encodeURIComponent(ids.join(","))
    : back;
  const [message, setMessage] = useState("");
  const [ready, setReady] = useState(!supabase);
  const [finished, setFinished] = useState(false);
  const subject = subjectForQuestion(id);
  const path = subject?.path ?? "/";
  const [session, setSession] = useState<Session | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [allQuestions, setQuestionList] = useState<Question[]>([]);
  const [questionListLoading, setQuestionListLoading] = useState(true);
  const [questionSearch, setQuestionSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const activeQuestionRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data.session);
        setReady(true);
      })
      .catch(() => setReady(true));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!id || !ready) return;
    setMessage("");
    setFinished(false);
    setLoading(true);
    setError("");
    setQuestion(null);
    setSaved(false);
    setShowAnswer(false);
    const items = subject
      ? subjectQuestions(subject.rows, session?.user.id, filters.sourceFilter)
      : [];
    const current = items.find((item) => item.id === id);
    setQuestionList(items);
    setQuestionListLoading(false);
    setQuestion(current ?? null);
    if (!current)
      setError("Question not found. Return to the bank and choose a question.");
    setLoading(false);
  }, [id, session?.user.id, subject, ready, filters.sourceFilter]);

  async function updateStatus(next: Status) {
    if (!question) return;
    const { error } = savePaperStatus(
      question.id,
      session?.user.id ?? "guest",
      next,
    );
    if (error) setMessage(error.message);
    else {
      setQuestion({ ...question, status: next });
      setQuestionList((items) =>
        items.map((item) =>
          item.id === question.id ? { ...item, status: next } : item,
        ),
      );
      setSaved(true);
      setMessage("");
    }
  }

  function bookmark(item: Question) {
    if (!toggleBookmark(item, session?.user.id)) {
      setMessage("Can’t save bookmarks. Enable browser storage and try again.");
      return;
    }
    const updated = { ...item, bookmarked: !item.bookmarked };
    setMessage("");
    setQuestion(updated);
    setQuestionList((items) => items.map((q) => (q.id === id ? updated : q)));
  }
  const clearedSuffix = filterSuffix({
    ...readFilters(new URLSearchParams()),
    sortOrder: filters.sortOrder,
  });
  const clearFilters = (suffix !== clearedSuffix || questionSearch) && (
    <button
      type="button"
      className="text-action reset-question-filters"
      onClick={() => {
        setQuestionSearch("");
        if (suffix !== clearedSuffix) {
          const url = new URL(window.location.href);
          url.search = clearedSuffix;
          window.history.replaceState(null, "", url);
        }
      }}
    >
      Clear filters
    </button>
  );

  const statementLines = question?.title.split("\n") ?? [];
  // Keep the active row in context when completing or unpinning it removes it from the filter.
  const matches = filterQuestions(allQuestions, filters);
  const contextual = filterQuestions(allQuestions, {
    ...filters,
    saved: false,
    statusFilter: "all",
  });
  const questionList = practice
    ? ids.flatMap((key) => allQuestions.filter((q) => q.id === key))
    : contextual.filter((q) => q.id === id || matches.includes(q));
  const questionIndex = questionList.findIndex((item) => item.id === id);
  const previousQuestionId =
    questionIndex > 0 ? questionList[questionIndex - 1].id : null;
  const nextQuestionId =
    questionIndex >= 0 ? (questionList[questionIndex + 1]?.id ?? null) : null;
  const visibleQuestions = questionList.filter((item) => {
    const searchText =
      `${item.title} ${item.source_tag ?? ""} ${item.topics.join(" ")}`.toLowerCase();
    return searchText.includes(questionSearch.trim().toLowerCase());
  });

  useEffect(() => {
    const active = activeQuestionRef.current;
    if (active?.parentElement)
      active.parentElement.scrollTop =
        active.offsetTop - active.parentElement.offsetTop - 12;
  }, [id, questionIndex]);

  return (
    <main className={practice ? "detail-page focus-mode" : "detail-page"}>
      <a className="skip" href="#prompt">
        Skip to question
      </a>
      <div className="detail-toolbar">
        <ThemeToggle />
        <Link href={path + back} className="back-link">
          <ArrowLeft size={16} /> Back to questions
        </Link>
        {!finished && questionIndex >= 0 && questionList.length > 1 && (
          <nav className="question-nav" aria-label="Move between questions">
            {previousQuestionId ? (
              <Link
                className="question-step"
                href={`/questions/${previousQuestionId}${suffix}`}
              >
                <ChevronLeft size={15} /> Previous
              </Link>
            ) : (
              <span className="question-step disabled" aria-disabled="true">
                <ChevronLeft size={15} /> Previous
              </span>
            )}
            <span className="question-position" aria-live="polite">
              {questionIndex + 1} of {questionList.length}
            </span>
            {nextQuestionId ? (
              <Link
                className="question-step"
                href={`/questions/${nextQuestionId}${suffix}`}
              >
                Next <ChevronRight size={15} />
              </Link>
            ) : (
              <span className="question-step disabled" aria-disabled="true">
                Next <ChevronRight size={15} />
              </span>
            )}
          </nav>
        )}
      </div>

      {!practice && clearFilters}
      <div className="detail-workspace">
        {!practice && (
          <aside className="question-index" aria-label="Question list">
            <div className="question-index-heading">
              <div className="question-index-title-row">
                <h2>Questions</h2>
                <span className="question-index-count">
                  {visibleQuestions.length}
                </span>
                {clearFilters}
              </div>
              <label className="search-box question-index-search">
                <Search size={15} aria-hidden="true" />
                <span className="visually-hidden">Find a question</span>
                <input
                  type="search"
                  name="find"
                  autoComplete="off"
                  aria-label="Find a question"
                  value={questionSearch}
                  onChange={(event) => setQuestionSearch(event.target.value)}
                  placeholder="Find a question…"
                />
              </label>
            </div>
            <nav
              className="question-index-list"
              aria-label="Matching questions"
            >
              {questionListLoading ? (
                <p className="question-index-empty" role="status">
                  Loading questions…
                </p>
              ) : visibleQuestions.length ? (
                visibleQuestions.map((item) => {
                  const SidebarStatus = statusIcons[item.status];
                  return (
                    <Link
                      key={item.id}
                      ref={item.id === id ? activeQuestionRef : undefined}
                      prefetch={false}
                      className={`question-index-item${item.id === id ? " active" : ""}`}
                      href={`/questions/${item.id}${suffix}`}
                      aria-current={item.id === id ? "page" : undefined}
                    >
                      <span className="question-index-source">
                        {sidebarSource(item.source_tag, filters.sourceFilter)}
                      </span>
                      <span className="question-index-title">
                        {getShortTitle(item.title)}
                      </span>
                      {ready && (
                        <SidebarStatus
                          className={`question-index-status ${item.status}`}
                          size={16}
                          strokeWidth={item.status === "solved" ? 3 : 2}
                          role="img"
                          aria-label={STATUS_LABEL[item.status]}
                        />
                      )}
                    </Link>
                  );
                })
              ) : (
                <p className="question-index-empty">
                  {questionList.length
                    ? "No questions match that search."
                    : "No questions available."}
                </p>
              )}
            </nav>
          </aside>
        )}

        <div className="detail-main" id="prompt" tabIndex={-1}>
          {practice && !finished && question && (
            <div className="set-heading">
              <h1>Quick practice</h1>
              <span>
                {questionIndex + 1} of {questionList.length}
              </span>
            </div>
          )}
          {message && <p role="alert">{message}</p>}
          {finished ? (
            <section className="detail-card">
              <h1>Practice summary</h1>
              <p>
                {questionList.filter((q) => q.status === "solved").length} of{" "}
                {questionList.length} currently marked completed
              </p>
              {questionList.map((item) => (
                <Link
                  className="review-row"
                  key={item.id}
                  href={`/questions/${item.id}${suffix}`}
                  onClick={() => setFinished(false)}
                >
                  <span>
                    {item.source_tag} · {item.topics.join(", ")}
                  </span>
                  <b>{STATUS_LABEL[item.status]}</b>
                </Link>
              ))}
              <Link className="primary-btn" href={path + back}>
                Return to questions
              </Link>
            </section>
          ) : loading || (question && question.id !== id) ? (
            <div className="empty-state loading-state" role="status">
              <div className="loader" aria-hidden="true" />
              <b>Loading question</b>
            </div>
          ) : error || !question ? (
            <div className="empty-state" role="alert">
              <b>{error || "Something went wrong."}</b>
            </div>
          ) : (
            <>
              <article className="detail-card">
                {!practice && (
                  <h1 className="visually-hidden">
                    {question.source_tag || "Question"}
                  </h1>
                )}
                <div className="detail-meta">
                  {question.source_tag && (
                    <span className="source-tag">{question.source_tag}</span>
                  )}
                  {question.topics.map((topic) => (
                    <span key={topic} className="general-tag">
                      {topic}
                    </span>
                  ))}
                  {!question.source_tag?.includes(question.kind) && <span className="general-tag">{question.kind}</span>}
                  {question.attempt && (
                    <span className="general-tag">{question.attempt}</span>
                  )}
                  <div className="detail-actions">
                    <Progress item={question} change={updateStatus} />
                    <SaveButton
                      item={question}
                      toggle={() => bookmark(question)}
                    />
                    {saved && <span role="status">Progress saved</span>}
                  </div>
                </div>

                <div className="detail-statement">
                  {statementLines.map((line, index) => (
                    <span className="prompt-text-line" key={index}>
                      {line || "\u00a0"}
                    </span>
                  ))}
                </div>
                <QuestionMedia item={question} />
              </article>

              {question.solution.promptOnly ? <p className="book-note">Theory review prompt · No model answer was supplied.</p> : <section className="answer-card">
                <div className="answer-heading-row">
                  <h2>{question.solution.drawing ? "Drawing procedure" : question.solution.program ? "C solution" : "Worked solution"}</h2>
                  <button
                    className="secondary-btn"
                    type="button"
                    aria-expanded={showAnswer}
                    aria-controls="worked-solution"
                    onClick={() => setShowAnswer((value) => !value)}
                  >
                    {showAnswer ? "Hide solution" : "Show solution"}
                  </button>
                </div>
                <div
                  id="worked-solution"
                  hidden={!showAnswer}
                  className="worked-solution"
                >
                  {showAnswer && (
                    <Suspense fallback={<p role="status">Loading solution…</p>}>
                      <SolutionSteps solution={question.solution} />
                    </Suspense>
                  )}
                </div>
              </section>}
              {practice && (
                <div className="set-actions">
                  {nextQuestionId ? (
                    <Link
                      className="primary-btn"
                      href={`/questions/${nextQuestionId}${suffix}`}
                    >
                      Next question <ChevronRight size={16} />
                    </Link>
                  ) : (
                    <button
                      className="primary-btn"
                      onClick={() => {
                        setFinished(true);
                        setShowAnswer(false);
                        window.scrollTo(0, 0);
                      }}
                    >
                      Review set
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
