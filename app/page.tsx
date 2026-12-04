"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Code2,
  LogIn,
  LogOut,
  Search,
  X,
} from "lucide-react";

type Question = {
  id: string;
  title: string;
  source_tag: string | null;
  topics: string[];
  url: string | null;
  status: "unsolved" | "attempted" | "solved";
};

type NoticeTone = "info" | "error";

function getQuestionCopy(statement: string) {
  const normalized = statement.trim().replace(/\s+/g, " ");
  const task = normalized.replace(
    /^(?:write|create|develop|implement)\s+(?:(?:a|an)\s+)?(?:(?:c\+\+|c#|c|java|python)\s+)?(?:program|algorithm)\s+(?:to|that|which|for)\s+/i,
    "",
  );
  const boundary = /(?:[.!?]\s+(?=[A-Z])|\s+[—–]\s+|\s+\()/g;
  let splitAt = -1;
  let separatorLength = 0;

  for (const match of task.matchAll(boundary)) {
    const index = match.index ?? -1;
    if (index >= 28) {
      splitAt = index;
      separatorLength = match[0].length;
      break;
    }
  }

  let title = splitAt >= 0 ? task.slice(0, splitAt) : task;
  let detail = splitAt >= 0 ? task.slice(splitAt + separatorLength) : "";

  if (title.length > 64) {
    const cutAt = title.lastIndexOf(" ", 64);
    if (cutAt > 28) {
      detail = `${title.slice(cutAt + 1)} ${detail}`.trim();
      title = title.slice(0, cutAt);
    }
  }

  title = title.trim().replace(/[.,;:!?—–-]+$/, "");
  detail = detail.trim().replace(/^[\s.,;:!?—–(-]+/, "").replace(/[)]$/, "");

  if (!title) title = normalized || "Untitled question";
  title = title[0].toUpperCase() + title.slice(1);

  return { title, detail };
}

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [showAuth, setShowAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<NoticeTone>("info");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All questions");
  const [recentlyUpdated, setRecentlyUpdated] = useState<string | null>(null);
  const updateTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setShowAuth(false);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(
    () => () => {
      if (updateTimer.current) clearTimeout(updateTimer.current);
    },
    [],
  );

  const loadQuestions = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);

    const { data, error } = await supabase
      .from("questions")
      .select("id,title,source_tag,topics,url,user_progress(status)")
      .order("created_at", { ascending: false });

    if (error) {
      setNotice(error.message);
      setNoticeTone("error");
    } else {
      setQuestions(
        (data ?? []).map((question: any) => ({
          id: question.id,
          title: question.title,
          source_tag: question.source_tag ?? null,
          topics: question.topics ?? [],
          url: question.url,
          status: question.user_progress?.[0]?.status ?? "unsolved",
        })),
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    if (authReady && isSupabaseConfigured) loadQuestions();
  }, [authReady, session, loadQuestions]);

  const filtered = questions.filter((question) => {
    const searchable = `${question.title} ${question.source_tag ?? ""} ${question.topics.join(" ")}`.toLowerCase();
    const matchesQuery = searchable.includes(query.toLowerCase());
    const matchesStatus =
      statusFilter === "All questions" ||
      (statusFilter === "Solved" && question.status === "solved") ||
      (statusFilter === "Attempted" && question.status === "attempted") ||
      (statusFilter === "Unsolved" && question.status === "unsolved");
    return matchesQuery && matchesStatus;
  });

  const solved = questions.filter((question) => question.status === "solved").length;
  const attempted = questions.filter((question) => question.status === "attempted").length;
  const unsolved = questions.filter((question) => question.status === "unsolved").length;
  const total = questions.length;
  const percent = total ? Math.round((solved / total) * 100) : 0;

  function notify(message: string, tone: NoticeTone = "info") {
    setNotice(message);
    setNoticeTone(tone);
  }

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    setAuthError("");
    setLoading(true);
    const result =
      authMode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) {
      setAuthError(result.error.message);
    } else if (authMode === "signup" && !result.data.session) {
      notify("Check your email to confirm your account, then sign in.");
    } else {
      setShowAuth(false);
    }

    setLoading(false);
  }

  async function updateStatus(question: Question, next: Question["status"]) {
    if (!session) {
      setAuthMode("login");
      setShowAuth(true);
      notify("Sign in to save your personal progress.");
      return;
    }
    if (!supabase) return;

    const { error } = await supabase.from("user_progress").upsert(
      {
        user_id: session.user.id,
        question_id: question.id,
        status: next,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,question_id" },
    );

    if (error) {
      notify(error.message, "error");
    } else {
      setQuestions((current) =>
        current.map((item) => (item.id === question.id ? { ...item, status: next } : item)),
      );
      setRecentlyUpdated(question.id);
      if (updateTimer.current) clearTimeout(updateTimer.current);
      updateTimer.current = setTimeout(() => setRecentlyUpdated(null), 1100);
    }
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setQuestions((current) => current.map((question) => ({ ...question, status: "unsolved" })));
    notify("You’ve signed out. You can still browse the question bank.");
  }

  if (!authReady) {
    return (
      <main className="loading-screen">
        <div className="loader" aria-hidden="true" />
        <span>Loading QB…</span>
      </main>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <main className="setup-screen">
        <section className="setup-card" aria-labelledby="setup-title">
          <div className="brand-mark" aria-hidden="true"><Code2 size={20} /></div>
          <h1 id="setup-title">Connect your workspace.</h1>
          <p className="muted">
            Add your Supabase project credentials to enable the question bank and optional accounts.
          </p>
          <div className="code-panel">
            <code>NEXT_PUBLIC_SUPABASE_URL=…</code>
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY=…</code>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="side-brand">
          <div className="brand-mark" aria-hidden="true"><Code2 size={19} /></div>
              <span className="brand-name">QB<span className="brand-dot">.</span></span>
        </div>

        <nav className="nav-stack" aria-label="Workspace navigation">
          <div className="nav-group">
            <a
              className="nav-item active"
              aria-current="page"
              href="#question-section-title"
            >
              <BookOpen size={17} />
              <span>SPM Question Bank</span>
            </a>
          </div>
        </nav>

        <div className="sidebar-bottom">
          {session ? (
            <div className="user-chip">
              <div className="avatar" aria-hidden="true">
                {session.user.email?.[0]?.toUpperCase() ?? "U"}
              </div>
              <div className="user-meta">
                <b>{session.user.email?.split("@")[0]}</b>
                <span>{session.user.email}</span>
              </div>
              <button className="icon-btn" title="Sign out" onClick={signOut} aria-label="Sign out">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div className="sidebar-note">
              <span className="guest-dot" aria-hidden="true" />
              Browsing as a guest
            </div>
          )}
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb" aria-label="Breadcrumb">
            <span>Workspace</span>
            <span className="breadcrumb-separator" aria-hidden="true">/</span>
            <b>SPM Question Bank</b>
          </div>
          <div className="top-actions">
            <span className="live-indicator">
              <i aria-hidden="true" />
              {session ? "Progress synced" : "Guest access"}
            </span>
            {session ? (
              <button className="secondary-btn account-top" onClick={signOut}>
                <LogOut size={15} />
                Sign out
              </button>
            ) : (
              <button
                className="primary-btn add-top"
                onClick={() => {
                  setAuthMode("login");
                  setAuthError("");
                  setShowAuth(true);
                }}
              >
                <LogIn size={16} />
                Sign in
              </button>
            )}
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <h1>SPM Question Bank</h1>
          </div>

          {notice && (
            <div
              className={`notice-banner ${noticeTone}`}
              role={noticeTone === "error" ? "alert" : "status"}
              aria-live={noticeTone === "error" ? "assertive" : "polite"}
            >
              <span>{notice}</span>
              <button onClick={() => setNotice("")} aria-label="Dismiss notice">
                <X size={16} />
              </button>
            </div>
          )}

          <div className="summary-strip" aria-label="Question progress summary">
            <div className="summary-item">
              <span>Total questions</span>
              <strong>{total}</strong>
            </div>
            <div className="summary-item solved">
              <span>Completed</span>
              <strong>{session ? solved : "—"}</strong>
            </div>
            <div className="summary-item attempted">
              <span>In progress</span>
              <strong>{session ? attempted : "—"}</strong>
            </div>
            <div className="summary-item remaining-summary">
              <span>Not started</span>
              <strong>{session ? unsolved : "—"}</strong>
            </div>
            <div className="summary-context">
              <span className="summary-progress">
                <span style={{ width: `${session ? percent : 0}%` }} />
              </span>
            <small>{session ? `${percent}% completed` : "Sign in to save personal progress."}</small>
            </div>
          </div>

          <section className="question-section" aria-labelledby="question-section-title">
            <div className="section-heading">
              <div>
                <h2 id="question-section-title">Questions</h2>
                <p className="muted">
                  {session
                    ? "Choose a status to keep your practice up to date."
                    : "Browse freely. Sign in when you want to save your progress."}
                </p>
              </div>
              <span className="question-count">{filtered.length} shown</span>
            </div>

            <div className="filter-row">
              <label className="search-box">
                <Search size={17} aria-hidden="true" />
                <span className="visually-hidden">Search questions or topics</span>
                <input
                  type="search"
                  aria-label="Search questions or topics"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search questions or topics…"
                />
              </label>
              <label className="select-wrap">
                <span className="filter-label">Status</span>
                <select
                  aria-label="Filter by progress status"
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option>All questions</option>
                  <option>Solved</option>
                  <option>Attempted</option>
                  <option>Unsolved</option>
                </select>
              </label>
            </div>

            <div className="table-wrap" role="table" aria-label="Programming questions">
              <div className="table-head" role="row">
                <span>Question</span>
                <span>Topics</span>
                <span>Your status</span>
                <span className="open-heading">Open</span>
              </div>

              {loading ? (
                <div className="empty-state loading-state" role="status" aria-live="polite">
                  <div className="loader" aria-hidden="true" />
                  <b>Loading questions</b>
                  <span>Your question bank is on its way.</span>
                </div>
              ) : filtered.length ? (
                filtered.map((question) => {
                  const copy = getQuestionCopy(question.title);
                  return (
                    <div
                      className={`question-row${recentlyUpdated === question.id ? " updated" : ""}`}
                      key={question.id}
                      role="row"
                    >
                    <div className="problem-cell" role="cell">
                      <div className="problem-mark" aria-hidden="true"><Code2 size={15} /></div>
                      <div className="problem-title">
                        {question.source_tag ? <span className="source-tag">{question.source_tag}</span> : null}
                        <b>{copy.title}</b>
                        {copy.detail ? <span className="problem-description">{copy.detail}</span> : null}
                      </div>
                    </div>
                    <div className="tag-list" role="cell" aria-label="Topics">
                      {question.topics.length ? (
                        question.topics
                          .flatMap((topic) => topic.split(","))
                          .map((topic) => topic.trim())
                          .filter(Boolean)
                          .slice(0, 4)
                          .map((topic, index) => <span key={`${question.id}-topic-${index}`}>{topic}</span>)
                      ) : (
                        <span className="general-tag">General</span>
                      )}
                    </div>
                    <div className="status-cell" role="cell">
                      {session ? (
                        <label className="status-control">
                          <span className="visually-hidden">Progress for {question.title}</span>
                          <select
                            className={`status-select ${question.status}`}
                            value={question.status}
                            onChange={(event) =>
                              updateStatus(question, event.target.value as Question["status"])
                            }
                          >
                            <option value="unsolved">Not started</option>
                            <option value="attempted">In progress</option>
                            <option value="solved">Completed</option>
                          </select>
                        </label>
                      ) : (
                        <button
                          className="text-action"
                          onClick={() => {
                            setAuthMode("login");
                            setAuthError("");
                            setShowAuth(true);
                          }}
                        >
                          Sign in to track
                        </button>
                      )}
                    </div>
                    <div className="open-cell" role="cell">
                      {question.url ? (
                        <a
                          className="open-link"
                          href={question.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${question.title}`}
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      ) : (
                        <span className="open-link disabled" aria-label="No problem link available">—</span>
                      )}
                    </div>
                    </div>
                  );
                })
              ) : (
                <div className="empty-state">
                  <div className="empty-icon" aria-hidden="true"><BookOpen size={20} /></div>
                  <b>
                    {query || statusFilter !== "All questions"
                      ? "No matching questions"
                      : "The question bank is empty"}
                  </b>
                  <span>
                    {query || statusFilter !== "All questions"
                      ? "Try another title, topic or status filter."
                      : "Questions will appear here when the workspace administrator adds them."}
                  </span>
                </div>
              )}
            </div>

            <div className="table-footer">
              <span>Showing {filtered.length} of {total} questions</span>
              <span className="footer-status">
                <CheckCircle2 size={15} aria-hidden="true" />
                {session ? "Progress is saved to your account" : "Sign-in is optional"}
              </span>
            </div>
          </section>

        </div>
      </section>

      {showAuth && (
        <div className="modal-backdrop" onClick={() => setShowAuth(false)}>
          <section
            className="modal-card auth-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <p className="modal-context">Optional account</p>
                <h2 id="auth-title">{authMode === "login" ? "Welcome back." : "Create your account."}</h2>
              </div>
              <button className="icon-btn modal-close" onClick={() => setShowAuth(false)} aria-label="Close">
                <X size={19} />
              </button>
            </div>
            <p className="muted auth-modal-copy">
              Browse QB without signing in. An account lets you save your own progress.
            </p>
            <form onSubmit={handleAuth} className="auth-form">
              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 6 characters"
                  minLength={6}
                  autoComplete={authMode === "login" ? "current-password" : "new-password"}
                  required
                />
              </label>
              {authError && <p className="error-text" role="alert">{authError}</p>}
              <button className="primary-btn full-btn" disabled={loading}>
                {loading ? "Please wait…" : authMode === "login" ? "Sign in" : "Create account"}
                <ArrowUpRight size={17} />
              </button>
            </form>
            <p className="auth-switch">
              {authMode === "login" ? "New to QB?" : "Already have an account?"}{" "}
              <button
                onClick={() => {
                  setAuthMode(authMode === "login" ? "signup" : "login");
                  setAuthError("");
                }}
              >
                {authMode === "login" ? "Create an account" : "Sign in"}
              </button>
            </p>
          </section>
        </div>
      )}
    </main>
  );
}
