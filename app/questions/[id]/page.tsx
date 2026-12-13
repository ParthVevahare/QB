"use client";

import { ThemeToggle } from "@/components/appearance";
import { subjectForQuestion, subjectQuestions, includePapers, paperQuestion, savePaperStatus } from "@/lib/papers";
import Link from "next/link";
import { filterQuestions, filterSuffix, readFilters } from "@/lib/question-filters";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import { mapQuestion, getAnswerPdfUrl, getReadableSourceTag, getShortTitle, STATUS_LABEL, type Question, type Status } from "@/lib/questions";
import { getCommonAutocadSetup, getProcedure } from "@/lib/procedures";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Search } from "lucide-react";

export default function QuestionPage() {
  const { id } = useParams<{ id: string }>();
  const filters = readFilters(useSearchParams());
  const suffix = filterSuffix(filters);
  const { path, rows } = subjectForQuestion(id);
  const [session, setSession] = useState<Session | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [allQuestions, setQuestionList] = useState<Question[]>([]);
  const [questionListLoading, setQuestionListLoading] = useState(true);
  const [questionListError, setQuestionListError] = useState(false);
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
    const paper = paperQuestion(id, session?.user.id);
    if (paper) {
      setQuestion(paper);
      setLoading(false);
      return;
    }
    if (!supabase) {
      setError("This question is unavailable in the local preview.");
      setLoading(false);
      return;
    }
    supabase
      .from("questions")
      .select("id,title,source_tag,sheet_number,question_number,course_outcome,question_image_url,answer_image_url,topics,url,user_progress(status)")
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
    if (rows) {
      setQuestionList(subjectQuestions(rows, session?.user.id));
      setQuestionListLoading(false);
      setQuestionListError(false);
      return;
    }
    if (!supabase) {
      setQuestionList(includePapers([]));
      setQuestionListLoading(false);
      return;
    }
    setQuestionListLoading(true);
    setQuestionListError(false);
    let cancelled = false;
    supabase
      .from("questions")
      .select("id,title,source_tag,sheet_number,question_number,course_outcome,question_image_url,answer_image_url,topics,url,user_progress(status)")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) setQuestionListError(true);
        else setQuestionList(includePapers((data ?? []).map(mapQuestion), session?.user.id));
        setQuestionListLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [session, rows]);

  async function updateStatus(next: Status) {
    if (!supabase || !session || !question) return;
    const { error } = paperQuestion(question.id)
      ? savePaperStatus(question.id, session.user.id, next)
      : await supabase.from("user_progress").upsert(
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

  const procedure = getProcedure(question?.source_tag ?? null);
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
            ) : questionListError ? (
              <p className="question-index-empty">Question list unavailable. Use Previous and Next to keep moving.</p>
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
                    {item.source_tag
                      ? getReadableSourceTag(item.source_tag)
                      : item.sheet_number != null
                        ? `Sheet ${item.sheet_number}`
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
                <h1 className="visually-hidden">{question.source_tag || "Question"}</h1>
                <div className="detail-meta">
                  {question.source_tag && <span className="source-tag">{getReadableSourceTag(question.source_tag)}</span>}
                  {question.topics.map((topic) => (
                    <span key={topic} className="general-tag">{topic}</span>
                  ))}
                  {question.marks && <span className="general-tag">{question.marks} marks</span>}
                  {question.attempt && <span className="general-tag">{question.attempt}</span>}
                  {question.course_outcome && <span className="general-tag">{question.course_outcome}</span>}
                </div>

                {rows ? null : question.question_image_url ? (
                  <figure className="question-figure">
                    <img src={question.question_image_url} alt={`Reference figure for ${getShortTitle(question.title)}`} />
                    <figcaption>Reference figure</figcaption>
                  </figure>
                ) : (
                  <p className="figure-unavailable">No reference figure was supplied for this question.</p>
                )}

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

                  {question.url && (
                    <a className="primary-btn" href={question.url} target="_blank" rel="noreferrer">
                      Open original link <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>

              {question.solution ? (
                <section className="answer-card">
                  <div className="answer-heading-row">
                    <h2>Worked solution</h2>
                    <button className="secondary-btn" type="button" aria-expanded={showAnswer}
                      aria-controls="worked-solution" onClick={() => setShowAnswer(value => !value)}>
                      {showAnswer ? "Hide solution" : "Show solution"}
                    </button>
                  </div>
                  <div id="worked-solution" hidden={!showAnswer} className="worked-solution">
                    {question.solution.split("\n").map((line, index) => <p key={index}>{line}</p>)}
                  </div>
                </section>
              ) : (
              <section className="answer-card" aria-labelledby="answer-heading">
                <div className="answer-heading-row">
                  <div>
                    <p className="sample-kicker">{procedure ? "Step-by-step answer" : "Drawing solution"}</p>
                    <h2 id="answer-heading">{procedure ? "Procedure" : "Answer drawing"}</h2>
                  </div>
                  {(question.answer_image_url || procedure) && (
                    <button
                      className="secondary-btn"
                      type="button"
                      aria-expanded={showAnswer}
                      aria-controls="answer-drawing"
                      onClick={() => setShowAnswer((visible) => !visible)}
                    >
                      {showAnswer ? (procedure ? "Hide procedure" : "Hide answer") : (procedure ? "Show procedure" : "Show answer")}
                    </button>
                  )}
                </div>
                {(question.answer_image_url || procedure) ? (
                  <div id="answer-drawing" hidden={!showAnswer}>
                    {showAnswer && (
                      <>
                        {procedure && (
                          <div className="procedure-guide">
                            <details className="procedure-common">
                              <summary>Common AutoCAD setup and drawing tips</summary>
                              <pre>{getCommonAutocadSetup()}</pre>
                            </details>
                            <div className="procedure-specific">
                              <p className="procedure-source">Question specific steps</p>
                              <h3>{procedure.heading}</h3>
                              <pre className="procedure-instructions">{procedure.instructions}</pre>
                            </div>
                          </div>
                        )}
                        {["A-Q4","C-Q4","M-Q4","M-Q5","P-Q4","P-Q5","Q-Q4","Q-Q5","R-Q4","R-Q5"].includes(question.source_tag ?? "") && (
                          <p className="answer-unavailable">This supplied drawing was reconstructed from a low-resolution figure. Dimensions are best-effort and require verification against the original paper.</p>
                        )}
                        {question.answer_needs_review && (
                          <p className="answer-unavailable">
                            {question.source_tag === "S3-Q2"
                              ? "Check the dimensions on this submitted drawing: it shows Ø40 mm × 65 mm, while this prompt asks for Ø50 mm × 70 mm."
                              : "Reference drawing only. Its dimensions differ from this question. Use the dimensions in the procedure above."}
                          </p>
                        )}
                        {question.answer_image_url ? (
                          <figure className="answer-figure">
                            <img src={question.answer_image_url} alt={`${procedure ? "Procedure drawing" : "Submitted answer drawing"} for ${getShortTitle(question.title)}`} />
                            <figcaption>
                              {procedure ? "Drawing for " : "Submitted drawing for "}{question.source_tag ? getReadableSourceTag(question.source_tag) : "this question"}
                              {getAnswerPdfUrl(question.source_tag) && (
                                <> · <a href={getAnswerPdfUrl(question.source_tag)!} target="_blank" rel="noreferrer">Open original PDF to zoom</a></>
                              )}
                            </figcaption>
                          </figure>
                        ) : (
                          <p className="answer-unavailable">No drawing has been added for this question yet.</p>
                        )}
                      </>
                    )}
                  </div>
                ) : question.answer_needs_review ? (
                  <p className="answer-unavailable">The submitted drawing does not match this prompt, so it is hidden until a verified answer is available.</p>
                ) : (
                  <p className="answer-unavailable">No answer drawing has been added for this question yet.</p>
                )}
              </section>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
