"use client";

import { WorkedMath } from "@/components/worked-math";
import { ThemeToggle } from "@/components/appearance";
import { subjectForQuestion, subjectQuestions, savePaperStatus } from "@/lib/papers";
import Link from "next/link";
import { filterQuestions, filterSuffix, readFilters } from "@/lib/question-filters";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { getShortTitle, STATUS_LABEL, type Question, type Status } from "@/lib/questions";
import { ArrowLeft, ChevronLeft, ChevronRight, Search } from "lucide-react";

export default function QuestionPage() {
  const { id } = useParams<{ id: string }>();
  const filters = readFilters(useSearchParams());
  const suffix = filterSuffix(filters);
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
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError("");
    setQuestion(null);
    setSaved(false);
    setShowAnswer(false);
    const items = subject ? subjectQuestions(subject.rows, session?.user.id) : [];
    const current = items.find(item => item.id === id);
    setQuestionList(items);
    setQuestionListLoading(false);
    setQuestion(current ?? null);
    if (!current) setError("Question not found.");
    setLoading(false);
  }, [id, session, subject]);

  async function updateStatus(next: Status) {
    if (!supabase || !session || !question) return;
    const { error } = savePaperStatus(question.id, session.user.id, next);
    if (error) setError(error.message);
    else {
      setQuestion({ ...question, status: next });
      setQuestionList(items => items.map(item => item.id === question.id ? { ...item, status: next } : item));
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    }
  }

  const clearedSuffix = filterSuffix({ ...readFilters(new URLSearchParams()), sortOrder: filters.sortOrder });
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
  const questionList = filterQuestions(allQuestions, filters);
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

  return (
    <main className="detail-page">
      <div className="detail-toolbar">
        <ThemeToggle />
        <Link href={path + suffix} className="back-link">
          <ArrowLeft size={16} /> Back to questions
        </Link>
        {questionIndex >= 0 && questionList.length > 1 && (
          <nav className="question-nav" aria-label="Move between questions">
            {previousQuestionId ? (
              <Link className="question-step" href={`/questions/${previousQuestionId}${suffix}`}>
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
              <Link className="question-step" href={`/questions/${nextQuestionId}${suffix}`}>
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

      {clearFilters}
      <div className="detail-workspace">
        <aside className="question-index" aria-label="Question list">
          <div className="question-index-heading">
            <div className="question-index-title-row">
              <h2>Questions</h2>
              <span className="question-index-count">{visibleQuestions.length}</span>
              {clearFilters}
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
          <nav className="question-index-list" aria-label="Matching questions">
            {questionListLoading ? (
              <p className="question-index-empty" role="status">Loading questions…</p>
            ) : visibleQuestions.length ? (
              visibleQuestions.map((item) => (
                <Link
                  key={item.id}
                  ref={item.id === id ? activeQuestionRef : undefined}
                  className={`question-index-item${item.id === id ? " active" : ""}`}
                  href={`/questions/${item.id}${suffix}`}
                  aria-current={item.id === id ? "page" : undefined}
                >
                  <span className="question-index-source">
                    {item.source_tag}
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
                <h1 className="visually-hidden">{question.source_tag || "Question"}</h1>
                <div className="detail-meta">
                  {question.source_tag && <span className="source-tag">{question.source_tag}</span>}
                  {question.topics.map((topic) => (
                    <span key={topic} className="general-tag">{topic}</span>
                  ))}
                  {question.marks && <span className="general-tag">{question.marks} marks</span>}
                  {question.attempt && <span className="general-tag">{question.attempt}</span>}
                </div>

                <div className="detail-statement">
                  {statementLines.map((line, index) => (
                    <span className="prompt-text-line" key={index}>{line || "\u00a0"}</span>
                  ))}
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
                    supabase && <Link href={path + suffix} className="text-action">Return to the question bank to sign in</Link>
                  )}

                </div>
              </article>

                <section className="answer-card">
                  <div className="answer-heading-row">
                    <h2>Worked solution</h2>
                    <button className="secondary-btn" type="button" aria-expanded={showAnswer}
                      aria-controls="worked-solution" onClick={() => setShowAnswer(value => !value)}>
                      {showAnswer ? "Hide solution" : "Show solution"}
                    </button>
                  </div>
                  <div id="worked-solution" hidden={!showAnswer} className="worked-solution">
                    {showAnswer && (typeof question.solution === "string"
                      ? question.solution.split("\n").map((line, index) => <p key={index}>{line}</p>)
                      : <WorkedMath solution={question.solution} />)}
                  </div>
                </section>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
