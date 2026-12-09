"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { mapQuestion, getReadableSourceTag, getShortTitle, STATUS_LABEL, type Question, type Status } from "@/lib/questions";
import { ANSWERS } from "@/lib/answers";
import { EXAMPLES } from "@/lib/examples";
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, Search, Star } from "lucide-react";

export default function QuestionPage() {
  const { id } = useParams<{ id: string }>();
  const [session, setSession] = useState<Session | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [questionList, setQuestionList] = useState<Question[]>([]);
  const [questionListLoading, setQuestionListLoading] = useState(true);
  const [questionListError, setQuestionListError] = useState(false);
  const [questionSearch, setQuestionSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [copied, setCopied] = useState(false);
  const activeQuestionRef = useRef<HTMLAnchorElement | null>(null);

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
      .select("id,title,source_tag,ese_marks,topics,url,user_progress(status)")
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
    if (!supabase) {
      setQuestionListLoading(false);
      return;
    }
    setQuestionListLoading(true);
    setQuestionListError(false);
    let cancelled = false;
    supabase
      .from("questions")
      .select("id,title,source_tag,module,ese_marks,topics,url,user_progress(status)")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) setQuestionListError(true);
        else setQuestionList((data ?? []).map(mapQuestion));
        setQuestionListLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [session]);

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
  const examples = question?.source_tag ? EXAMPLES[question.source_tag] ?? [] : [];
  const statementLines = question?.title.split("\n") ?? [];
  const questionIndex = questionList.findIndex((item) => item.id === id);
  const previousQuestionId = questionIndex > 0 ? questionList[questionIndex - 1].id : null;
  const nextQuestionId = questionIndex >= 0 ? questionList[questionIndex + 1]?.id ?? null : null;
  const visibleQuestions = questionList.filter((item) => {
    const searchText = `${item.title} ${item.source_tag ?? ""} ${item.topics.join(" ")}`.toLowerCase();
    return searchText.includes(questionSearch.trim().toLowerCase());
  });

  useEffect(() => {
    activeQuestionRef.current?.scrollIntoView({ block: "nearest" });
  }, [id, questionIndex]);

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
        {questionIndex >= 0 && questionList.length > 1 && (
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
              {questionIndex + 1} of {questionList.length}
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

      <div className="detail-workspace">
        <aside className="question-index" aria-label="Question list">
          <div className="question-index-heading">
            <div className="question-index-title-row">
              <h2>Questions</h2>
              <span className="question-index-count">{questionList.length}</span>
            </div>
            <label className="search-box question-index-search">
              <Search size={15} aria-hidden="true" />
              <span className="visually-hidden">Find a question</span>
              <input
                type="search"
                aria-label="Find a question"
                value={questionSearch}
                onChange={(event) => setQuestionSearch(event.target.value)}
                placeholder="Find a question…"
              />
            </label>
          </div>
          <nav className="question-index-list" aria-label="All questions">
            {questionListLoading ? (
              <p className="question-index-empty" role="status">Loading questions…</p>
            ) : questionListError ? (
              <p className="question-index-empty">Question list unavailable. Use Previous and Next to keep moving.</p>
            ) : visibleQuestions.length ? (
              visibleQuestions.map((item) => (
                <Link
                  key={item.id}
                  ref={item.id === id ? activeQuestionRef : undefined}
                  className={`question-index-item${item.id === id ? " active" : ""}`}
                  href={`/questions/${item.id}`}
                  aria-current={item.id === id ? "page" : undefined}
                >
                  <span className="question-index-source">
                    {item.source_tag
                      ? getReadableSourceTag(item.source_tag)
                      : item.module != null
                        ? `Module ${item.module}`
                        : "Question"}
                  </span>
                  <span className="question-index-title">{getShortTitle(item.title)}</span>
                  {session && (
                    <span
                      className={`question-index-status ${item.status}`}
                      title={STATUS_LABEL[item.status]}
                      role="img"
                      aria-label={STATUS_LABEL[item.status]}
                    />
                  )}
                </Link>
              ))
            ) : (
              <p className="question-index-empty">
                {questionList.length ? "No questions match that search." : "No questions available."}
              </p>
            )}
          </nav>
        </aside>

        <div className="detail-main">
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
                  {question.topics.map((topic) => (
                    <span key={topic} className="general-tag">{topic}</span>
                  ))}
                  {question.ese_marks && (
                    <span className="ese-marks-badge">
                      <Star size={14} aria-hidden="true" />{question.ese_marks} marks
                    </span>
                  )}
                </div>

                <div className="detail-statement">
                  {statementLines.map((line, index) => {
                    const isCodeLine = /^\s*\d+\.\s/.test(line) || /^\s*(?:#include|int main\s*\(|return\s|case\s+\d+|default\s*:|switch\s*\(|do\s*\{|while\s*\(|for\s*\(|printf\s*\(|scanf\s*\(|\}|\);)/.test(line);
                    const isTableLine = /\|.*\|/.test(line);
                    if (isCodeLine) {
                      return <code className="prompt-code-line" key={index}>{line}</code>;
                    }
                    if (isTableLine) {
                      return <code className="prompt-table-line" key={index}>{line}</code>;
                    }
                    return <span className="prompt-text-line" key={index}>{line || "\u00a0"}</span>;
                  })}
                </div>

                <div className="detail-actions">
                  {session ? (
                    <label className="status-control">
                      <span className="filter-label">Your status</span>
                      <select
                        className={`status-select ${question.status}`}
                        value={question.status}
                        onChange={(event) => updateStatus(event.target.value as Status)}
                      >
                        <option value="unsolved">{STATUS_LABEL.unsolved}</option>
                        <option value="attempted">{STATUS_LABEL.attempted}</option>
                        <option value="solved">{STATUS_LABEL.solved}</option>
                      </select>
                      {saved && <span className="saved-flag" role="status" aria-live="polite">Saved</span>}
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

              {examples.length > 0 && (
                <section className="sample-card" aria-labelledby="sample-heading">
                  <div className="sample-heading-row">
                    <div>
                      <p className="sample-kicker">Try the program</p>
                      <h2 id="sample-heading">Sample input and output</h2>
                    </div>
                    <span className="sample-count">{examples.length} examples</span>
                  </div>
                  <div className="sample-grid">
                    {examples.map((example, index) => (
                      <article className="sample-case" key={`${question.id}-sample-${index}`}>
                        <h3>Example {index + 1}</h3>
                        <div className="sample-io">
                          <div>
                            <span>Input</span>
                            <pre><code>{example.input || "(no input)"}</code></pre>
                          </div>
                          <div>
                            <span>Output</span>
                            <pre><code>{example.output || "(no output)"}</code></pre>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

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
        </div>
      </div>
    </main>
  );
}
