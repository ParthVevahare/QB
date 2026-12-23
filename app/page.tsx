"use client";

import {
  ALL_TOPICS,
  ALL_STATUS,
  ALL_SOURCES,
  ALL_OUTCOMES,
  readFilters,
  filterQuestions,
  matchesSource,
  filterSuffix,
} from "@/lib/question-filters";
import { TopicPicker } from "@/components/topic-picker";
import { examPath } from "@/lib/catalog";
import { Sky, SaveButton, Progress } from "@/components/study";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  SlidersHorizontal,
  Shuffle,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { ThemeToggle } from "@/components/appearance";
import { usePathname, useSearchParams } from "next/navigation";
import {
  subjects,
  subjectQuestions,
  toggleBookmark,
  savePaperStatus,
} from "@/lib/papers";
import Link from "next/link";
import Image from "next/image";
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { PasswordField } from "@/components/password-field";
import {
  getSourceGroupOrder,
  STATUS_LABEL,
  type Question,
  type Status,
} from "@/lib/questions";
import {
  ArrowUpRight,
  Clock3,
  FlaskConical, Atom, Calculator, Zap, DraftingCompass, CodeXml,
  CheckCircle2,
  Layers,
  LogIn,
  LogOut,
  UserRound,
  Search,
  Timer,
  X,
} from "lucide-react";

const subjectIcons: Record<string, typeof Layers> = {
  "/chemistry": FlaskConical, "/maths": Calculator, "/physics": Atom,
  "/bee": Zap, "/drawing": DraftingCompass, "/spm": CodeXml,
};

type NoticeTone = "info" | "error";

export default function Home() {
  return (
    <Suspense
      fallback={<main className="loading-screen">Loading questions…</main>}
    >
      <QuestionBank />
    </Suspense>
  );
}

function AccountMenu({ email, signOut }: { email?: string; signOut: () => void }) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function dismiss(event: Event) {
      const panel = menu.current;
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) {
        panel.open = false;
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  return (
    <details ref={menu} className="account-menu" onKeyDown={event => {
      if (event.key === "Escape" && event.currentTarget.open) {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }
    }}>
      <summary aria-label="Account" title="Account">
        {email?.charAt(0).toUpperCase() || <UserRound size={18} aria-hidden />}
      </summary>
      <div>
        {email && <p>{email}</p>}
        <button type="button" onClick={signOut}><LogOut size={16} aria-hidden />Sign out</button>
      </div>
    </details>
  );
}

function QuestionBank() {
  const path = usePathname();
  const initial = readFilters(useSearchParams(), path);
  const router = useRouter();
  const [onlySaved, setOnlySaved] = useState(initial.saved);
  const [expanded, setExpanded] = useState(
    initial.statusFilter !== "all" ||
      initial.sourceFilter !== "all" ||
      initial.outcomeFilter !== "all" ||
      initial.sortOrder !== "sheet",
  );
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement) &&
        !document.querySelector('[role="dialog"], dialog[open]')
      ) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const subject = subjects.find((item) => item.path === path) ?? subjects[0];
  const rows = subject.rows;
  const paperNames = subject.papers;
  const facets = useMemo(() => [...new Set(rows.map(row => row.kind))]
    .sort((a, b) => a.localeCompare(b, "en", {numeric: true})), [rows]);
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup" | "reset">(
    "login",
  );
  const [showAuth, setShowAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [notice, setNotice] = useState("");
  const [noticeTone, setNoticeTone] = useState<NoticeTone>("info");
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [query, setQuery] = useState(initial.query);
  const [statusFilter, setStatusFilter] = useState<Status | typeof ALL_STATUS>(
    initial.statusFilter,
  );
  const [topicFilter, setTopicFilter] = useState(initial.topicFilter);
  const [sourceFilter, setSourceFilter] = useState(initial.sourceFilter);
  const [outcomeFilter, setOutcomeFilter] = useState(initial.outcomeFilter);
  const [sortOrder, setSortOrder] = useState<"recent" | "sheet">(
    initial.sortOrder,
  );

  const authDialogRef = useRef<HTMLElement | null>(null);
  const authTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }
    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data.session);
        setAuthReady(true);
      })
      .catch(() => {
        setAuthReady(true);
        notify("Couldn’t restore sign-in. Refresh to retry.", "error");
      });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession) setShowAuth(false);
    });
    return () => data.subscription.unsubscribe();
  }, [rows]);

  // Close auth modal with Escape
  useEffect(() => {
    if (!showAuth) return;
    const dialog = authDialogRef.current;
    const previousFocus = authTriggerRef.current;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(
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
      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !dialog?.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !dialog?.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    window.requestAnimationFrame(() =>
      dialog?.querySelector<HTMLInputElement>('input[type="email"]')?.focus(),
    );
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousBodyOverflow;
      window.requestAnimationFrame(() => {
        if (previousFocus?.isConnected) previousFocus.focus();
      });
    };
  }, [showAuth]);

  useEffect(() => {
    if (!authReady) return;
    const refresh = () =>
      setQuestions(subjectQuestions(rows, session?.user.id, sourceFilter));
    refresh();
    setLoading(false);
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [authReady, rows, session?.user.id, sourceFilter]);

  const sourceQuestions = useMemo(() =>
    questions.filter(q => matchesSource(q, sourceFilter)), [questions, sourceFilter]);
  const sourceGroups = useMemo(() =>
    [...new Set(questions.map(q => q.unit))]
      .filter(group => subject.path !== "/drawing" || group.startsWith("Sheet "))
      .sort((a,b) => getSourceGroupOrder(a) - getSourceGroupOrder(b)), [questions, subject]);
  const filters = useMemo(
    () => ({
      saved: onlySaved,
      query,
      topicFilter,
      statusFilter,
      sourceFilter,
      outcomeFilter,
      sortOrder,
    }),
    [
      onlySaved,
      query,
      topicFilter,
      statusFilter,
      sourceFilter,
      outcomeFilter,
      sortOrder,
    ],
  );
  const filtered = useMemo(
    () => filterQuestions(questions, filters),
    [questions, filters],
  );
  const suffix = filterSuffix(filters);

  // Keep browser Back in sync without creating a history entry per keystroke.
  useEffect(() => {
    const url = new URL(window.location.href);
    const current = filterSuffix(readFilters(url.searchParams));
    if (current === suffix) return;
    for (const key of new URLSearchParams(current).keys())
      url.searchParams.delete(key);
    new URLSearchParams(suffix).forEach((value, key) =>
      url.searchParams.set(key, value),
    );
    window.history.replaceState(null, "", url);
  }, [suffix]);

  const shown = filtered;
  const hasFilters =
    onlySaved ||
    sortOrder !== "sheet" ||
    query !== "" ||
    topicFilter !== ALL_TOPICS ||
    statusFilter !== ALL_STATUS ||
    sourceFilter !== ALL_SOURCES ||
    outcomeFilter !== ALL_OUTCOMES;

  const solved = questions.filter((q) => q.status === "solved").length;
  const total = questions.length;
  const percent = total ? Math.round((solved / total) * 100) : 0;

  function notify(message: string, tone: NoticeTone = "info") {
    setNotice(message);
    setNoticeTone(tone);
  }

  function openAuth(mode: "login" | "signup" = "login") {
    const activeElement = document.activeElement;
    authTriggerRef.current =
      activeElement instanceof HTMLElement ? activeElement : null;
    setAuthMode(mode);
    setAuthError("");
    setShowAuth(true);
  }

  function chooseSource(next: string) {
    setSourceFilter(next);
    setTopicFilter(ALL_TOPICS);
    // Keep useful refinements, but never land on an empty unit because of a stale filter.
    if (next !== ALL_SOURCES && !filterQuestions(questions, {
      ...filters, sourceFilter: next, topicFilter: ALL_TOPICS,
    }).length) {
      setOnlySaved(false);
      setQuery("");
      setStatusFilter(ALL_STATUS);
      setOutcomeFilter(ALL_OUTCOMES);
    }
  }

  const exam = examPath(subject, sourceFilter);

  function clearFilters() {
    setOnlySaved(false);
    setSortOrder("sheet");
    setQuery("");
    setTopicFilter(ALL_TOPICS);
    setStatusFilter(ALL_STATUS);
    setSourceFilter(ALL_SOURCES);
    setOutcomeFilter(ALL_OUTCOMES);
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
        options: { redirectTo: window.location.href },
      });
      if (error) setAuthError(error.message);
    } catch {
      setAuthError(
        `Couldn’t connect to ${provider === "google" ? "Google" : "GitHub"} sign-in. Please try again.`,
      );
    } finally {
      setAuthLoading(false);
    }
  }

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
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

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    try {
      await submitAuth(event);
    } catch {
      setAuthError("Unable to connect. Check your connection and try again.");
    } finally {
      setAuthLoading(false);
    }
  }
  function updateStatus(question: Question, next: Status) {
    const { error } = savePaperStatus(
      question.id,
      session?.user.id ?? "guest",
      next,
    );
    if (error) {
      notify(error.message, "error");
    } else {
      setQuestions((current) =>
        current.map((i) => (i.id === question.id ? { ...i, status: next } : i)),
      );
    }
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setStatusFilter(ALL_STATUS);
    notify("You’ve signed out. You can still browse the question bank.");
  }

  function practice() {
    const pool = [...filtered];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const ids = pool.slice(0, 5).map((q) => q.id);
    if (!ids.length) return;
    const params = new URLSearchParams(suffix);
    params.set("set", ids.join(","));
    router.push("/questions/" + ids[0] + "?" + params);
  }
  function bookmark(item: Question) {
    if (!toggleBookmark(item, session?.user.id))
      return notify(
        "Can’t save bookmarks. Enable browser storage and try again.",
        "error",
      );
    setQuestions((items) =>
      items.map((q) =>
        q.id === item.id ? { ...q, bookmarked: !q.bookmarked } : q,
      ),
    );
  }
  const extra = [
    statusFilter !== "all",
    sourceFilter !== "all",
    outcomeFilter !== "all",
    sortOrder !== "sheet",
  ].filter(Boolean).length;
  return (
    <main className="app-shell">
      <a className="skip" href="#questions">
        Skip to questions
      </a>
      <section className="main-area">
        <header className="topbar">
          <Link className="side-brand" href="/">
            <BookOpen size={25} aria-hidden="true" />
            <span className="brand-name">
              QB<span className="brand-dot">.</span>
            </span>
            <span className="brand-byline">by Parth V</span>
          </Link>
          <div className="top-actions">
            <Link
              className="exam-link"
              href={"/exam?subject=" + exam.slice(1)}
            >
              <Timer size={18} aria-hidden /> Exam mode
            </Link>
            {isSupabaseConfigured &&
              (session ? (
                <AccountMenu email={session.user.email} signOut={signOut} />
              ) : (
                <button
                  className="primary-btn add-top"
                  onClick={() => openAuth("login")}
                >
                  <LogIn size={16} />
                  Sign in
                </button>
              ))}
            <ThemeToggle />
          </div>
        </header>

        <div className="cover">
          <Sky />
          <div className="cover-copy">
            <h1>
              Question Bank<span className="brand-dot">.</span>
            </h1>
            <button
              className="primary-btn practice"
              title="Shuffle up to five matching questions"
              disabled={!filtered.length}
              onClick={practice}
            >
              <Shuffle size={17} aria-hidden />{" "}
              {filtered.length
                ? "Practise " +
                  Math.min(5, filtered.length) +
                  (filtered.length === 1 ? " question" : " questions")
                : "Quick practice"}{" "}
              <ArrowRight size={17} aria-hidden />
            </button>
          </div>
        </div>
        <div className="page-content">
          <div className="switcher">
            <nav className="subjects" aria-label="Change section">
              {subjects.map((item) => {
                const Icon = subjectIcons[item.path] ?? Layers;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    data-subject={item.path}
                    aria-current={item === subject ? "page" : undefined}
                  >
                    <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                    <span title={item.title}>{item.name}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="completion">
              <span>
                <strong>
                  {solved} / {total}
                </strong>{" "}
                completed
              </span>
              <progress
                aria-label="Subject completion"
                value={percent}
                max={100}
              />
            </div>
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

          <section
            id="questions"
            className="question-section"
            aria-label={subject.title}
          >
            <div className="tools">
              <label className="search-box">
                <Search size={17} aria-hidden="true" />
                <span className="visually-hidden">
                  Search questions or topics
                </span>
                <input
                  ref={search}
                  type="search"
                  name="q"
                  autoComplete="off"
                  aria-keyshortcuts="/"
                  aria-label="Search questions or topics"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search questions or topics…"
                />
              </label>
              <TopicPicker
                groupLabel={subject.facet === "Marks" ? "By paper" : subject.path === "/drawing"
                  ? "By source" : subject.path === "/spm" ? "By module" : "By unit"}
                questions={sourceQuestions}
                value={topicFilter}
                onChange={(topic, group) => {
                  if (group && (subject.facet === "Marks" || subject.path === "/drawing") &&
                      (sourceFilter === ALL_SOURCES || sourceFilter === "ese-only")) {
                    setSourceFilter(group);
                    setExpanded(true);
                  }
                  setTopicFilter(topic);
                }}
              />
              <button
                className="secondary-btn refine"
                aria-controls="more"
                aria-expanded={expanded}
                onClick={() => setExpanded(!expanded)}
              >
                <SlidersHorizontal size={16} aria-hidden />
                Filters {extra || ""}
              </button>
              <button
                className="secondary-btn saved-toggle"
                aria-pressed={onlySaved}
                onClick={() => setOnlySaved(!onlySaved)}
              >
                <Bookmark size={16} aria-hidden />
                Saved ({questions.filter((q) => q.bookmarked).length})
              </button>
            </div>
            <div id="more" className="more" hidden={!expanded}>
              <label className="select-wrap source-select">
                {subject.source} or paper
                <select
                  aria-label="Filter by source"
                  value={sourceFilter}
                  onChange={(e) => chooseSource(e.target.value)}
                >
                  <option value="all">All {subject.source.toLowerCase()}s and papers</option>
                  {["/drawing", "/spm"].includes(subject.path) && <option value="ese-only">ESE only</option>}
                  <optgroup label={subject.source + "s"}>
                    {sourceGroups.map((name, i) => (
                      <option key={name} value={name}>{subject.source === "Unit" && name !== "Earlier syllabus" ? "Unit " + (i+1) + " · " : ""}{name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="Exam papers">
                    {paperNames.map(name => <option key={name} value={name}>{name}</option>)}
                  </optgroup>
                </select>
              </label>
              <label className="select-wrap">
                {subject.facet}
                <select
                  aria-label={"Filter by " + subject.facet.toLowerCase()}
                  value={outcomeFilter}
                  onChange={(e) => setOutcomeFilter(e.target.value)}
                >
                  <option value="all">{subject.facet === "Marks" ? "All marks" : "All " + subject.facet.toLowerCase() + "s"}</option>
                  {facets.map(value => <option key={value} value={value}>{value}</option>)}
                </select>
              </label>
              <label className="select-wrap sort-select-wrap">
                Order
                <span className="filter-label">Sort by</span>
                <select
                  aria-label="Sort questions"
                  value={sortOrder}
                  onChange={(e) =>
                    setSortOrder(e.target.value as "recent" | "sheet")
                  }
                >
                  <option value="sheet">{subject.path === "/chemistry" || subject.source === "Module" ? "Module order" : "Source order"}</option>
                  <option value="recent">{subject.path === "/bee" ? "Bank order" : "Newest papers first"}</option>
                </select>
              </label>
              <label className="select-wrap">
                Progress
                <span className="filter-label">Status</span>
                <select
                  aria-label="Filter by progress status"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(
                      e.target.value as Status | typeof ALL_STATUS,
                    )
                  }
                >
                  <option value={ALL_STATUS}>All progress</option>
                  <option value="solved">{STATUS_LABEL.solved}</option>
                  <option value="attempted">{STATUS_LABEL.attempted}</option>
                  <option value="unsolved">{STATUS_LABEL.unsolved}</option>
                </select>
              </label>
            </div>
            <div className="matches">
              <h2 aria-live="polite" aria-atomic="true">
                {loading
                  ? "Loading…"
                  : filtered.length +
                    (hasFilters ? " of " + total : "") +
                    (filtered.length === 1 && !hasFilters
                      ? " question"
                      : " questions")}
              </h2>
              {hasFilters && (
                <button
                  className="text-action clear-filters"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              )}
            </div>
            <div
              className="table-wrap"
              data-tracking="true"
              role={loading || !shown.length ? "group" : "table"}
              aria-label="Questions"
            >
              {!loading && shown.length > 0 && (
                <div className="table-head" role="row">
                  <span role="columnheader">Question</span>
                  <span role="columnheader">Topics</span>
                  <span role="columnheader">Progress</span>
                  <span className="open-heading" role="columnheader">
                    <span className="visually-hidden">Save</span>
                  </span>
                </div>
              )}

              {loading ? (
                <div
                  className="empty-state loading-state"
                  role="status"
                  aria-live="polite"
                >
                  <div className="loader" aria-hidden="true" />
                  <b>Loading questions</b>
                  <span>Your question bank is on its way.</span>
                </div>
              ) : shown.length ? (
                shown.map((question) => (
                  <div className="question-row" key={question.id} role="row">
                    <div className="problem-cell" role="cell">
                      <Link
                        href={`/questions/${question.id}${suffix}`}
                        prefetch={false}
                        className="problem-link"
                      >
                        <div className="problem-title">
                          {question.source_tag && (
                            <div className="problem-meta-row">
                              {question.source_tag && (
                                <span className="source-tag">
                                  {question.source_tag}
                                </span>
                              )}
                              <span className="general-tag">{question.kind}</span>
                            </div>
                          )}
                          <b className="title-clamp">{question.title}</b>
                        </div>
                      </Link>
                    </div>

                    <div className="tag-list" role="cell" aria-label="Topics">
                      {question.topics.length ? (
                        question.topics.slice(0, 3).map((topic) => (
                          <button
                            key={`${question.id}-${topic}`}
                            aria-pressed={topicFilter === topic}
                            className={`tag-btn${topicFilter === topic ? " active" : ""}`}
                            onClick={() =>
                              setTopicFilter(
                                topicFilter === topic ? ALL_TOPICS : topic,
                              )
                            }
                            title={`Filter by ${topic}`}
                          >
                            {topic}
                          </button>
                        ))
                      ) : (
                        <span className="general-tag">General</span>
                      )}
                      {question.topics.length > 3 && (
                        <span className="general-tag">
                          +{question.topics.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="status-cell" role="cell">
                      <Progress
                        item={question}
                        change={(s) => updateStatus(question, s)}
                      />
                    </div>
                    <div className="open-cell" role="cell">
                      <SaveButton
                        item={question}
                        toggle={() => bookmark(question)}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <b>
                    {onlySaved && !questions.some((q) => q.bookmarked)
                      ? "No saved questions yet"
                      : "No matching questions"}
                  </b>
                  <span>
                    {onlySaved && !questions.some((q) => q.bookmarked)
                      ? "Use the bookmark beside a question to save it here."
                      : "Try another topic or clear the filters."}
                  </span>
                  {hasFilters && (
                    <button className="secondary-btn" onClick={clearFilters}>
                      Clear filters
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="table-footer">
              <span>
                {questions.filter((item) => item.status === "attempted").length}{" "}
                in progress ·{" "}
                {questions.filter((item) => item.status === "unsolved").length}{" "}
                not started
              </span>
              <span className="footer-status">
                <CheckCircle2 size={15} aria-hidden="true" />
                {session
                  ? "Account progress in this browser"
                  : "Guest progress in this browser"}
              </span>
            </div>
          </section>
          <Feedback ready={!loading && !showAuth} />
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
                <p className="modal-context">
                  {authMode === "reset"
                    ? "Password recovery"
                    : "Optional account"}
                </p>
                <h2 id="auth-title">
                  {authMode === "login"
                    ? "Welcome back."
                    : authMode === "signup"
                      ? "Create your account."
                      : "Reset your password."}
                </h2>
              </div>
              <button
                className="icon-btn modal-close"
                onClick={() => setShowAuth(false)}
                aria-label="Close"
              >
                <X size={19} />
              </button>
            </div>
            <p className="muted auth-modal-copy">
              {authMode === "reset"
                ? "Enter the email address on your account and we’ll send you a reset link."
                : "Account progress and guest progress stay separate in this browser."}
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
                    <Image
                      unoptimized
                      src="https://developers.google.com/static/identity/images/g-logo.png"
                      width="18"
                      height="18"
                      alt=""
                      aria-hidden="true"
                    />
                    <span>
                      {authLoading ? "Please wait…" : "Continue with Google"}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="oauth-btn oauth-github-btn full-btn"
                    onClick={() => handleOAuthSignIn("github")}
                    disabled={authLoading}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      width="18"
                      height="18"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        fill="currentColor"
                        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.56 7.56 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"
                      />
                    </svg>
                    <span>
                      {authLoading ? "Please wait…" : "Continue with GitHub"}
                    </span>
                  </button>
                </>
              )}
              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  spellCheck={false}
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
                  autoComplete={
                    authMode === "login" ? "current-password" : "new-password"
                  }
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
              {authError && (
                <p className="error-text" role="alert">
                  {authError}
                </p>
              )}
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
              {authMode === "login"
                ? "New to QB?"
                : authMode === "signup"
                  ? "Already have an account?"
                  : "Remembered it?"}{" "}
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

const feedbackUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeHWM4Stj2-9yZHFaoLvrlQ_gyJG49MBzFckClachgjmW1Ebw/viewform?usp=publish-editor";
const feedbackKey = "qb:feedback:v1";
const reminderGap = 5 * 60 * 1000;

function Feedback({ ready }: { ready: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = useRef(false);

  useEffect(() => {
    if (!ready || shown.current) return;
    const url = new URL(window.location.href);
    const preview = url.searchParams.get("feedback") === "preview";
    const reminderDue = Date.now() + 3000;
    let timer: number;

    function tryShow() {
      const popup = dialog.current;
      if (!popup || shown.current || popup.open || document.hidden) return;
      if (document.activeElement?.matches("input, select, textarea, [contenteditable=true]") ||
          document.querySelector('[role="dialog"], dialog[open]')) return;

      // Explicit previews never spend one of the two automatic invitations.
      if (preview) {
        shown.current = true;
        popup.showModal();
        url.searchParams.delete("feedback");
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        return;
      }

      try {
        const previous = localStorage.getItem(feedbackKey);
        // Only returning visitors get a short delay before their reminder.
        const remaining = reminderDue - Date.now();
        if (previous && previous !== "done" && remaining > 0) {
          window.clearTimeout(timer);
          timer = window.setTimeout(tryShow, remaining);
          return;
        }
        if (previous && (previous === "done" || Date.now() - Number(previous) < reminderGap)) return;
        shown.current = true;
        popup.showModal();
        localStorage.setItem(feedbackKey, previous ? "done" : String(Date.now()));
      } catch {
        // The footer and preview remain available if browser storage is blocked.
        shown.current = true;
      }
    }

    function afterFieldBlur() {
      // Wait for the next field to receive focus before deciding whether to ask.
      window.clearTimeout(timer);
      timer = window.setTimeout(tryShow, 150);
    }

    tryShow();
    document.addEventListener("visibilitychange", tryShow);
    document.addEventListener("focusout", afterFieldBlur);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tryShow);
      document.removeEventListener("focusout", afterFieldBlur);
    };
  }, [ready]);

  function openForm() {
    try {
      // Google Forms cannot report completion back to this page.
      localStorage.setItem(feedbackKey, "done");
    } catch { /* Keep the link usable when storage is disabled. */ }
    dialog.current?.close();
  }

  return (
    <>
      <a className="text-action feedback-link" href={feedbackUrl} target="_blank"
         rel="noopener noreferrer" onClick={openForm}>
        Give feedback <ArrowUpRight size={16} aria-hidden />
      </a>
      <dialog
        ref={dialog}
        className="feedback-popup"
        aria-labelledby="feedback-title"
        aria-describedby="feedback-time"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <section>
          <div className="feedback-body">
            <h2 id="feedback-title" tabIndex={-1}>Please take a moment to share your experience with us.</h2>
            <p id="feedback-time">
              <Clock3 size={18} aria-hidden />
              <span>The form takes <strong>less than 30 seconds</strong>.</span>
            </p>
            <button type="button" className="icon-btn feedback-close" aria-label="Close feedback request"
              onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden />
            </button>
            <div className="feedback-actions">
              <a href={feedbackUrl} className="primary-btn" target="_blank" rel="noopener noreferrer"
                onClick={openForm}>
                Give feedback <ArrowUpRight size={18} aria-hidden />
              </a>
              <button type="button" className="secondary-btn" onClick={() => dialog.current?.close()}>
                Not now
              </button>
            </div>
          </div>
        </section>
      </dialog>
      <style jsx>{`
        .feedback-popup {
          width: min(448px, calc(100% - 32px));
          max-height: calc(100dvh - 32px);
          padding: 0;
          overflow: auto;
          overscroll-behavior: contain;
          background: var(--surface);
          color: var(--ink);
          border: 0;
          border-radius: 16px;
          box-shadow: 0 22px 72px rgb(5 22 19 / 30%);
        }
        .feedback-popup::backdrop { background: rgb(5 22 19 / 52%); }
        :global(body:has(.feedback-popup[open])) { overflow: hidden; }
        section { position: relative; }
        .feedback-close {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          color: var(--ink);
          background: var(--surface);
          border: 0;
        }
        .feedback-close:hover { color: var(--accent-strong); background: var(--accent-soft); }
        .feedback-body { padding: clamp(20px, 5vw, 30px); }
        h2 {
          margin: 0;
          padding-inline-end: 36px;
          font: 850 clamp(22px, 5.5vw, 27px)/1.2 var(--display);
          letter-spacing: -.025em;
          text-wrap: pretty;
        }
        h2:focus { outline: none; }
        #feedback-time {
          display: flex;
          align-items: baseline;
          gap: 8px;
          margin: 12px 0 0;
          color: var(--muted);
          font: 600 15px/1.5 var(--sans);
        }
        #feedback-time :global(svg) { flex: none; align-self: flex-start; margin-top: 2px; color: var(--accent); }
        #feedback-time strong { color: var(--ink); font-weight: 800; }
        .feedback-actions {
          margin-top: 26px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 12px;
        }
        .feedback-actions > * {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          min-height: 46px;
          height: auto;
          padding: 10px 18px;
          border-radius: 8px;
          font: 800 15px/1.35 var(--sans);
          white-space: normal;
          text-align: center;
        }
        @media (max-width: 380px) {
          .feedback-actions { grid-template-columns: 1fr; gap: 8px; margin-top: 20px; }
          .feedback-close { top: 8px; right: 8px; }
        }
        @media (max-height: 480px) {
          .feedback-close { top: 8px; }
          .feedback-body { padding-block: 16px; }
          .feedback-actions { margin-top: 16px; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .feedback-popup[open] { animation: appear .22s var(--ease); }
          @keyframes appear { from { opacity: 0; transform: translateY(8px); } }
        }
      `}</style>
    </>
  );
}
