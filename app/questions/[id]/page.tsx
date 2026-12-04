"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { mapQuestion, getReadableSourceTag, STATUS_LABEL, type Question, type Status } from "@/lib/questions";
import { ANSWERS } from "@/lib/answers";
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy } from "lucide-react";

export default function QuestionPage() {
  const { id } = useParams<{ id: string }>();
  const [session, setSession] = useState<Session | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [questionIds, setQuestionIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !id) return;
    setLoading(true);
    setError("");
    setQuestion(null);
    setShowAnswer(false);
    setCopied(false);
    setSaved(false);
    supabase
      .from("questions")
      .select("id,title,source_tag,topics,url,user_progress(status)")
      .eq("id", id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else if (!data) setError("Question not found.");
        else setQuestion(mapQuestion(data));
        setLoading(false);
      });
  }, [id, session]);

  useEffect(() => {
    if (!supabase) return;
    supabase
      .from("questions")
      .select("id")
      .order("created_at", { ascending: false })
      .then(({ data }) => setQuestionIds((data ?? []).map((item) => item.id)));
  }, []);

  async function updateStatus(next: Status) {
    if (!supabase || !session || !question) return;
    const { error } = await supabase.from("user_progress").upsert(
      {
        user_id: session.user.id,
        question_id: question.id,
        status: next,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,question_id" },
    );
    if (error) setError(error.message);
    else {
      setQuestion({ ...question, status: next });
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    }
  }

  const answer = question?.source_tag ? ANSWERS[question.source_tag] : undefined;
  const questionIndex = questionIds.indexOf(id);
  const previousQuestionId = questionIndex > 0 ? questionIds[questionIndex - 1] : null;
  const nextQuestionId = questionIndex >= 0 ? questionIds[questionIndex + 1] ?? null : null;

  async function copyAnswer() {
    if (!answer) return;
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setError("Could not copy automatically. Select the code and copy it.");
    }
  }

  return (
    <main className="detail-page">
      <div className="detail-toolbar">
        <Link href="/" className="back-link">
          <ArrowLeft size={16} /> Back to questions
        </Link>
        {questionIndex >= 0 && questionIds.length > 1 && (
          <nav className="question-nav" aria-label="Move between questions">
            {previousQuestionId ? (
              <Link className="question-step" href={`/questions/${previousQuestionId}`}>
                <ChevronLeft size={15} /> Previous
              </Link>
            ) : (
              <span className="question-step disabled" aria-disabled="true">
                <ChevronLeft size={15} /> Previous
              </span>
            )}
            <span className="question-position" aria-live="polite">
              {questionIndex + 1} of {questionIds.length}
            </span>
            {nextQuestionId ? (
              <Link className="question-step" href={`/questions/${nextQuestionId}`}>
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

      {loading ? (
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
            <div className="detail-meta">
              {question.source_tag && <span className="source-tag">{getReadableSourceTag(question.source_tag)}</span>}
              {question.topics.map((t) => (
                <span key={t} className="general-tag">{t}</span>
              ))}
            </div>

            <h1 className="detail-statement">{question.title}</h1>

            <div className="detail-actions">
              {session ? (
                <label className="status-control">
                  <span className="filter-label">Your status</span>
                  <select
                    className={`status-select ${question.status}`}
                    value={question.status}
                    onChange={(e) => updateStatus(e.target.value as Status)}
                  >
                    <option value="unsolved">{STATUS_LABEL.unsolved}</option>
                    <option value="attempted">{STATUS_LABEL.attempted}</option>
                    <option value="solved">{STATUS_LABEL.solved}</option>
                  </select>
                  {saved && <span className="saved-flag">Saved ✓</span>}
                </label>
              ) : (
                <Link href="/" className="text-action">Sign in on the dashboard to track progress</Link>
              )}

              {question.url && (
                <a className="primary-btn" href={question.url} target="_blank" rel="noreferrer">
                  Open original link <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>

          <section className="answer-card" aria-labelledby="answer-heading">
            <div className="answer-heading-row">
              <h2 id="answer-heading">Solution</h2>
              {answer && showAnswer && (
                <button className="copy-code-btn" onClick={copyAnswer}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "Copied" : "Copy code"}
                </button>
              )}
            </div>
            {answer ? (
              <>
                <button className="show-answer-btn" onClick={() => setShowAnswer((value) => !value)}>
                  {showAnswer ? "Hide answer" : "Show answer"}
                </button>
                {showAnswer && <pre className="answer-code"><code>{answer}</code></pre>}
              </>
            ) : (
              <p className="answer-unavailable">The answer for this question has not been added yet.</p>
            )}
          </section>
        </>
      )}
    </main>
  );
}
