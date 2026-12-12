"use client";

import { includePapers, paperQuestion, savePaperStatus } from "@/lib/papers";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { PasswordField } from "@/components/password-field";
import {
  compareQuestionOrder,
  getSourceGroup,
  getSourceGroupLabel,
  getSourceGroupOrder,
  getShortTitle,
  getReadableSourceTag,
  mapQuestion,
  STATUS_LABEL,
  type Question,
  type Status,
} from "@/lib/questions";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  PencilRuler,
  LogIn,
  LogOut,
  Search,
  X,
} from "lucide-react";

type NoticeTone = "info" | "error";

const ALL_TOPICS = "All topics";
const ALL_STATUS = "all";
const ALL_SOURCES = "all";
const ESE_ONLY = "ese-only";
const ALL_OUTCOMES = "all";
const PAGE_SIZE = 25;

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup" | "reset">("login");
  const [showAuth, setShowAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<NoticeTone>("info");
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<Status | typeof ALL_STATUS>(ALL_STATUS);
  const [topicFilter, setTopicFilter] = useState(ALL_TOPICS);
  const [sourceFilter, setSourceFilter] = useState(ALL_SOURCES);
  const [outcomeFilter, setOutcomeFilter] = useState(ALL_OUTCOMES);
  const [sortOrder, setSortOrder] = useState<"recent" | "sheet">("sheet");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [recentlyUpdated, setRecentlyUpdated] = useState<string | null>(null);
  const updateTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const authDialogRef = useRef<HTMLElement | null>(null);
  const authTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let preferredTheme: "light" | "dark" = "light";
    try {
      const savedTheme = window.localStorage.getItem("qb-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        preferredTheme = savedTheme;
      }
    } catch {
      // Keep the default theme when storage is unavailable.
    }
    document.documentElement.dataset.theme = preferredTheme;
    setTheme(preferredTheme);
  }, []);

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

  // Close auth modal with Escape
  useEffect(() => {
    if (!showAuth) return;
    const dialog = authDialogRef.current;
    const previousFocus = authTriggerRef.current;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () => Array.from(
      dialog?.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    ).filter((element) => element.getClientRects().length > 0);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowAuth(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (!focusable.length) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialog?.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    window.requestAnimationFrame(() => dialog?.querySelector<HTMLInputElement>('input[type="email"]')?.focus());
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousBodyOverflow;
      window.requestAnimationFrame(() => {
        if (previousFocus?.isConnected) previousFocus.focus();
      });
    };
  }, [showAuth]);

  const loadQuestions = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("questions")
      .select("id,title,source_tag,sheet_number,question_number,course_outcome,question_image_url,answer_image_url,topics,url,user_progress(status)")
      .order("created_at", { ascending: false });

    if (error) {
      setLoadFailed(true);
      setNotice("Questions couldn’t be loaded. Check your connection and try again.");
      setNoticeTone("error");
    } else {
      setQuestions(includePapers((data ?? []).map(mapQuestion), session?.user.id));
      setLoadFailed(false);
      setNotice("");
    }
    setLoading(false);
  }, [session?.user.id]);

  useEffect(() => {
    if (authReady && isSupabaseConfigured) loadQuestions();
  }, [authReady, session, loadQuestions]);

  // Topic list with counts, most common first
  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of questions) for (const t of q.topics) counts.set(t, (counts.get(t) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [questions]);

  const sourceGroups = useMemo(() => [...new Set(questions.map((q) => getSourceGroup(q.source_tag)).filter((group): group is string => Boolean(group)))].sort((a, b) => getSourceGroupOrder(a) - getSourceGroupOrder(b)), [questions]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return questions.filter((q) => {
      const searchable = `${q.title} ${q.source_tag ?? ""} ${q.topics.join(" ")} ${q.course_outcome ?? ""}`.toLowerCase();
      return (
        searchable.includes(needle) &&
        (topicFilter === ALL_TOPICS || q.topics.includes(topicFilter)) &&
        (statusFilter === ALL_STATUS || q.status === statusFilter) &&
        (sourceFilter === ALL_SOURCES || (sourceFilter === ESE_ONLY ? getSourceGroup(q.source_tag)?.startsWith("exam-") : getSourceGroup(q.source_tag) === sourceFilter)) &&
        (outcomeFilter === ALL_OUTCOMES || q.course_outcome === outcomeFilter)
      );
    });
  }, [questions, query, topicFilter, statusFilter, sourceFilter, outcomeFilter]);

  const sorted = useMemo(() => {
    if (sortOrder !== "sheet") return filtered;
    return [...filtered].sort(compareQuestionOrder);
  }, [filtered, sortOrder]);

  // Reset pagination whenever filters change
  useEffect(() => setVisible(PAGE_SIZE), [query, topicFilter, statusFilter, sourceFilter, outcomeFilter, sortOrder]);

  const shown = sorted.slice(0, visible);
  const hasFilters = query !== "" || topicFilter !== ALL_TOPICS || statusFilter !== ALL_STATUS ||
    sourceFilter !== ALL_SOURCES || outcomeFilter !== ALL_OUTCOMES;

  const solved = questions.filter((q) => q.status === "solved").length;
  const attempted = questions.filter((q) => q.status === "attempted").length;
  const unsolved = questions.filter((q) => q.status === "unsolved").length;
  const total = questions.length;
  const percent = total ? Math.round((solved / total) * 100) : 0;

  function notify(message: string, tone: NoticeTone = "info") {
    setNotice(message);
    setNoticeTone(tone);
  }

  function openAuth(mode: "login" | "signup" = "login") {
    const activeElement = document.activeElement;
    authTriggerRef.current = activeElement instanceof HTMLElement ? activeElement : null;
    setAuthMode(mode);
    setAuthError("");
    setShowAuth(true);
  }

  function clearFilters() {
    setQuery("");
    setTopicFilter(ALL_TOPICS);
    setStatusFilter(ALL_STATUS);
    setSourceFilter(ALL_SOURCES);
    setOutcomeFilter(ALL_OUTCOMES);
  }

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem("qb-theme", nextTheme);
    } catch {
      // The selected theme still applies for this page view.
    }
  }

  async function handleOAuthSignIn(provider: "google" | "github") {
    if (!supabase) {
      setAuthError("Sign-in is unavailable right now. Please try again later.");
      return;
    }
    setAuthError("");
    setAuthLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: window.location.origin },
      });
      if (error) setAuthError(error.message);
    } catch {
      setAuthError(`Couldn’t connect to ${provider === "google" ? "Google" : "GitHub"} sign-in. Please try again.`);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setAuthError("");
    setAuthLoading(true);
    if (authMode === "reset") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        setAuthError(error.message);
      } else {
        setShowAuth(false);
        notify("Password reset link sent. Check your email.");
      }
      setAuthLoading(false);
      return;
    }

    const result =
      authMode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });

    if (result.error) {
      setAuthError(result.error.message);
    } else if (authMode === "signup" && !result.data.session) {
      setShowAuth(false);
      notify("Check your email to confirm your account, then sign in.");
    } else {
      setShowAuth(false);
    }
    setAuthLoading(false);
  }

  async function updateStatus(question: Question, next: Status) {
    if (!session) {
      openAuth("login");
      notify("Sign in to save your personal progress.");
      return;
    }
    if (!supabase) return;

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

    if (error) {
      notify(error.message, "error");
    } else {
      setQuestions((current) => current.map((i) => (i.id === question.id ? { ...i, status: next } : i)));
      setRecentlyUpdated(question.id);
      if (updateTimer.current) clearTimeout(updateTimer.current);
      updateTimer.current = setTimeout(() => setRecentlyUpdated(null), 1100);
    }
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setQuestions((current) => current.map((q) => ({ ...q, status: "unsolved" })));
    setStatusFilter(ALL_STATUS);
    notify("You’ve signed out. You can still browse the question bank.");
  }

  if (!authReady) {
    return (
      <main className="loading-screen">
        <div className="loader" aria-hidden="true" />
        <span>Loading questions…</span>
      </main>
    );
  }

  if (!isSupabaseConfigured) {
    return (
      <main className="setup-screen">
        <section className="setup-card" aria-labelledby="setup-title">
          <div className="brand-mark" aria-hidden="true"><PencilRuler size={20} /></div>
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
          <div className="brand-mark" aria-hidden="true"><PencilRuler size={19} /></div>
          <div className="brand-copy"><span className="brand-name">QB<span className="brand-dot">.</span></span><span className="brand-byline">by Parth V</span></div>
        </div>

        <nav className="nav-stack" aria-label="Workspace navigation">
          <div className="nav-group">
            <Link className="nav-item active" aria-current="page" href="/">
              <BookOpen size={17} />
              <span>Engineering Drawing Questions</span>
            </Link>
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
            <b>Engineering Drawing Questions</b>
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
              <button className="primary-btn add-top" onClick={() => openAuth("login")}>
                <LogIn size={16} />
                Sign in
              </button>
            )}
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "dark"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="12" r="3.7" />
                  <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2.5 12h2m15 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M20.2 15.3A8.5 8.5 0 0 1 8.7 3.8 8.7 8.7 0 1 0 20.2 15.3Z" />
                  <path d="M16.7 4.5v3.2m-1.6-1.6h3.2" />
                </svg>
              )}
            </button>
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <h1>Engineering Drawing Questions</h1>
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
                    ? "Open a question to read it in full and update your status."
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
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions or topics…"
                />
              </label>
              <label className="select-wrap">
                <span className="filter-label">Source</span>
                <select aria-label="Filter by source" value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
                  <option value={ALL_SOURCES}>All sources</option>
                  <option value={ESE_ONLY}>ESE only (PYQs)</option>
                  {sourceGroups.map((group) => (
                    <option key={group} value={group}>{getSourceGroupLabel(group)}</option>
                  ))}
                </select>
              </label>
              <label className="select-wrap">
                <span className="filter-label">Course outcome</span>
                <select aria-label="Filter by course outcome" value={outcomeFilter} onChange={(e) => setOutcomeFilter(e.target.value)}>
                  <option value={ALL_OUTCOMES}>All outcomes</option>
                  {["CO 1", "CO 2", "CO 3", "CO 4", "CO 5"].map((outcome) => (
                    <option key={outcome} value={outcome}>{outcome}</option>
                  ))}
                </select>
              </label>
              <label className="select-wrap topic-select-wrap">
                <span className="filter-label">Topic</span>
                <select aria-label="Filter by topic" value={topicFilter} onChange={(e) => setTopicFilter(e.target.value)}>
                  <option value={ALL_TOPICS}>All topics ({total})</option>
                  {topics.map(([topic, count]) => (
                    <option key={topic} value={topic}>{topic} ({count})</option>
                  ))}
                </select>
              </label>
              <label className="select-wrap sort-select-wrap">
                <span className="filter-label">Sort by</span>
                <select
                  aria-label="Sort questions"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as "recent" | "sheet")}
                >
                  <option value="sheet">Source and question order</option>
                  <option value="recent">Recently added</option>
                </select>
              </label>
              {session && (
                <label className="select-wrap">
                  <span className="filter-label">Status</span>
                  <select
                    aria-label="Filter by progress status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as Status | typeof ALL_STATUS)}
                  >
                    <option value={ALL_STATUS}>All progress</option>
                    <option value="solved">{STATUS_LABEL.solved}</option>
                    <option value="attempted">{STATUS_LABEL.attempted}</option>
                    <option value="unsolved">{STATUS_LABEL.unsolved}</option>
                  </select>
                </label>
              )}
              {hasFilters && (
                <button className="secondary-btn" onClick={clearFilters}>
                  <X size={14} /> Clear
                </button>
              )}
            </div>

            <div className="table-wrap" role="table" aria-label="Engineering drawing questions">
              <div className="table-head" role="row">
                <span role="columnheader">Question</span>
                <span role="columnheader">Topics</span>
                <span role="columnheader">Your status</span>
                <span className="open-heading" role="columnheader">Link</span>
              </div>

              {loading ? (
                <div className="empty-state loading-state" role="status" aria-live="polite">
                  <div className="loader" aria-hidden="true" />
                  <b>Loading questions</b>
                  <span>Your question bank is on its way.</span>
                </div>
              ) : shown.length ? (
                shown.map((question) => (
                  <div
                    className={`question-row${recentlyUpdated === question.id ? " updated" : ""}`}
                    key={question.id}
                    role="row"
                  >
                    <div className="problem-cell" role="cell">
                      <Link href={`/questions/${question.id}`} className="problem-link">
                        <div className="problem-mark" aria-hidden="true"><PencilRuler size={15} /></div>
                        <div className="problem-title">
                          {(question.source_tag || question.course_outcome) && (
                            <div className="problem-meta-row">
                              {question.source_tag && <span className="source-tag">{getReadableSourceTag(question.source_tag)}</span>}
                              {question.course_outcome && <span className="general-tag">{question.course_outcome}</span>}
                            </div>
                          )}
                          <b className="title-clamp">{getShortTitle(question.title)}</b>
                        </div>
                        <ChevronRight size={16} className="row-chevron" aria-hidden="true" />
                      </Link>
                    </div>

                    <div className="tag-list" role="cell" aria-label="Topics">
                      {question.topics.length ? (
                        question.topics.slice(0, 3).map((topic) => (
                          <button
                            key={`${question.id}-${topic}`}
                            className={`tag-btn${topicFilter === topic ? " active" : ""}`}
                            onClick={() => setTopicFilter(topic)}
                            title={`Filter by ${topic}`}
                          >
                            {topic}
                          </button>
                        ))
                      ) : (
                        <span className="general-tag">General</span>
                      )}
                      {question.topics.length > 3 && (
                        <span className="general-tag">+{question.topics.length - 3}</span>
                      )}
                    </div>

                    <div className="status-cell" role="cell">
                      {session ? (
                        <label className="status-control">
                          <span className="visually-hidden">
                            Progress for {getShortTitle(question.title)}
                          </span>
                          <select
                            className={`status-select ${question.status}`}
                            value={question.status}
                            onChange={(e) => updateStatus(question, e.target.value as Status)}
                          >
                            <option value="unsolved">{STATUS_LABEL.unsolved}</option>
                            <option value="attempted">{STATUS_LABEL.attempted}</option>
                            <option value="solved">{STATUS_LABEL.solved}</option>
                          </select>
                        </label>
                      ) : (
                        <button className="text-action" onClick={() => openAuth("login")}>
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
                          aria-label={`Open original link for ${getShortTitle(question.title)}`}
                          title="Open original link"
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      ) : (
                        <span className="open-link disabled" aria-label="No link available">—</span>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <div className="empty-icon" aria-hidden="true"><BookOpen size={20} /></div>
                  <b>
                    {loadFailed
                      ? "Couldn’t load questions"
                      : hasFilters
                        ? "No matching questions"
                        : "The question bank is empty"}
                  </b>
                  <span>
                    {loadFailed
                      ? "Check your connection, then try again."
                      : hasFilters
                        ? "Try changing your search, sheet, course outcome, topic or other filters."
                        : "Questions will appear here when the workspace administrator adds them."}
                  </span>
                  {loadFailed ? (
                    <button className="secondary-btn" onClick={loadQuestions}>Try again</button>
                  ) : hasFilters && (
                    <button className="secondary-btn" onClick={clearFilters}>Clear filters</button>
                  )}
                </div>
              )}
            </div>

            {filtered.length > shown.length && (
              <div className="load-more">
                <button className="secondary-btn" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Show more ({filtered.length - shown.length} left)
                </button>
              </div>
            )}

            <div className="table-footer">
              <span>Showing {shown.length} of {filtered.length} questions</span>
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
            ref={authDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-heading">
              <div>
                <p className="modal-context">{authMode === "reset" ? "Password recovery" : "Optional account"}</p>
                <h2 id="auth-title">
                  {authMode === "login" ? "Welcome back." : authMode === "signup" ? "Create your account." : "Reset your password."}
                </h2>
              </div>
              <button className="icon-btn modal-close" onClick={() => setShowAuth(false)} aria-label="Close">
                <X size={19} />
              </button>
            </div>
            <p className="muted auth-modal-copy">
              {authMode === "reset"
                ? "Enter the email address on your account and we’ll send you a reset link."
                : "Browse questions without signing in. An account lets you save your progress."}
            </p>
            <form onSubmit={handleAuth} className="auth-form">
              {authMode !== "reset" && (
                <>
                  <button
                    type="button"
                    className="oauth-btn oauth-google-btn full-btn"
                    onClick={() => handleOAuthSignIn("google")}
                    disabled={authLoading}
                  >
                    <img
                      src="https://developers.google.com/static/identity/images/g-logo.png"
                      width="18"
                      height="18"
                      alt=""
                      aria-hidden="true"
                    />
                    <span>{authLoading ? "Please wait…" : "Continue with Google"}</span>
                  </button>
                  <button
                    type="button"
                    className="oauth-btn oauth-github-btn full-btn"
                    onClick={() => handleOAuthSignIn("github")}
                    disabled={authLoading}
                  >
                    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false">
                      <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.56 7.56 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                    <span>{authLoading ? "Please wait…" : "Continue with GitHub"}</span>
                  </button>
                </>
              )}
              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </label>
              {authMode !== "reset" && (
                <PasswordField
                  key={authMode}
                  id="auth-password"
                  label="Password"
                  value={password}
                  onChange={setPassword}
                  placeholder="At least 6 characters"
                  minLength={6}
                  autoComplete={authMode === "login" ? "current-password" : "new-password"}
                />
              )}
              {authMode === "login" && (
                <button
                  type="button"
                  className="auth-inline-link"
                  onClick={() => {
                    setAuthMode("reset");
                    setPassword("");
                    setAuthError("");
                  }}
                >
                  Forgot password?
                </button>
              )}
              {authError && <p className="error-text" role="alert">{authError}</p>}
              <button className="primary-btn full-btn" disabled={authLoading}>
                {authLoading
                  ? "Please wait…"
                  : authMode === "reset"
                    ? "Send reset link"
                    : authMode === "login"
                      ? "Sign in"
                      : "Create account"}
                <ArrowUpRight size={17} />
              </button>
            </form>
            <p className="auth-switch">
              {authMode === "login" ? "New to Q?" : authMode === "signup" ? "Already have an account?" : "Remembered it?"}{" "}
              <button
                type="button"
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
