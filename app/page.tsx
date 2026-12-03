"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  Activity, ArrowUpRight, BookOpen, CheckCircle2, Code2, LayoutDashboard,
  LogIn, LogOut, Search, Target, X
} from "lucide-react";

type Question = {
  id: string;
  title: string;
  topics: string[];
  url: string | null;
  status: "unsolved" | "attempted" | "solved";
};

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [showAuth, setShowAuth] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All questions");
  const [activeNav, setActiveNav] = useState("Dashboard");

  useEffect(() => {
    if (!supabase) { setAuthReady(true); return; }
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

  const loadQuestions = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("questions")
      .select("id,title,topics,url,user_progress(status)")
      .order("created_at", { ascending: false });
    if (error) {
      setNotice(error.message);
    } else {
      setQuestions((data ?? []).map((q: any) => ({
        id: q.id,
        title: q.title,
        topics: q.topics ?? [],
        url: q.url,
        status: q.user_progress?.[0]?.status ?? "unsolved"
      })));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (authReady && isSupabaseConfigured) loadQuestions();
  }, [authReady, session, loadQuestions]);

  const filtered = questions.filter(q => {
    const matchesQuery = (q.title + " " + q.topics.join(" ")).toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "All questions" ||
      (statusFilter === "Solved" && q.status === "solved") ||
      (statusFilter === "Attempted" && q.status === "attempted") ||
      (statusFilter === "Unsolved" && q.status === "unsolved");
    return matchesQuery && matchesStatus;
  });

  const solved = questions.filter(q => q.status === "solved").length;
  const attempted = questions.filter(q => q.status === "attempted").length;
  const total = questions.length;
  const percent = total ? Math.round((solved / total) * 100) : 0;

  async function handleAuth(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setAuthError("");
    setLoading(true);
    const result = authMode === "signup"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) setAuthError(result.error.message);
    else if (authMode === "signup" && !result.data.session) setNotice("Check your email to confirm your account, then sign in.");
    else setShowAuth(false);
    setLoading(false);
  }

  async function updateStatus(question: Question, next: Question["status"]) {
    if (!session) {
      setAuthMode("login");
      setShowAuth(true);
      setNotice("Sign in to save your personal progress.");
      return;
    }
    if (!supabase) return;
    const { error } = await supabase.from("user_progress").upsert({
      user_id: session.user.id,
      question_id: question.id,
      status: next,
      updated_at: new Date().toISOString()
    }, { onConflict: "user_id,question_id" });
    if (error) setNotice(error.message);
    else setQuestions(old => old.map(q => q.id === question.id ? { ...q, status: next } : q));
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setQuestions(old => old.map(q => ({ ...q, status: "unsolved" })));
    setNotice("You've signed out. You can still browse the question bank.");
  }

  if (!authReady) return <main className="loading-screen"><div className="loader" /><span>Loading QB…</span></main>;

  if (!isSupabaseConfigured) return (
    <main className="setup-screen">
      <div className="setup-card">
        <div className="brand-mark"><Code2 size={23}/></div>
        <p className="eyebrow">QB · INITIAL SETUP</p>
        <h1>Connect your workspace.</h1>
        <p className="muted">Add your Supabase project credentials to enable the question bank and optional accounts.</p>
        <div className="code-panel"><span>NEXT_PUBLIC_SUPABASE_URL=...</span><span>NEXT_PUBLIC_SUPABASE_ANON_KEY=...</span></div>
      </div>
    </main>
  );

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="side-brand"><div className="brand-mark"><Code2 size={21}/></div><span>QB<span className="brand-dot">.</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          <button className={activeNav === "Dashboard" ? "nav-item active" : "nav-item"} onClick={() => setActiveNav("Dashboard")}><LayoutDashboard size={17}/>Dashboard</button>
          <button className={activeNav === "Question bank" ? "nav-item active" : "nav-item"} onClick={() => setActiveNav("Question bank")}><BookOpen size={17}/>Question bank</button>
        </nav>
        <div className="workspace-label second-label">YOUR WORK</div>
        <nav className="nav-list">
          <button className={activeNav === "Progress" ? "nav-item active" : "nav-item"} onClick={() => setActiveNav("Progress")}><Activity size={17}/>Progress</button>
        </nav>
        <div className="sidebar-bottom">
          {session ? <div className="user-chip"><div className="avatar">{session.user.email?.[0]?.toUpperCase() ?? "U"}</div><div className="user-meta"><b>{session.user.email?.split("@")[0]}</b><span>{session.user.email}</span></div><button className="icon-btn" title="Sign out" onClick={signOut}><LogOut size={16}/></button></div> : <div className="sidebar-note">Browsing as a guest</div>}
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <b>{activeNav}</b></div>
          <div className="top-actions">
            <span className="live-indicator"><i/> {session ? "Progress synced" : "Guest access"}</span>
            {session
              ? <button className="secondary-btn account-top" onClick={signOut}><LogOut size={15}/> Sign out</button>
              : <button className="primary-btn add-top" onClick={() => { setAuthMode("login"); setAuthError(""); setShowAuth(true); }}><LogIn size={16}/> Sign in</button>}
          </div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div><p className="eyebrow">YOUR PROGRAMMING WORKSPACE</p><h1>{activeNav === "Dashboard" ? "A clearer way to learn." : activeNav}</h1><p className="muted">Keep your programming questions organised and track what you've learned.</p></div>
            <div className="date-pill"><Target size={15}/> Learn at your own pace</div>
          </div>

          {notice && <div className="notice-banner">{notice}<button onClick={() => setNotice("")}><X size={15}/></button></div>}

          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Total questions</span><div className="stat-icon purple"><BookOpen size={18}/></div></div><strong>{total}</strong><small>In the question bank</small></article>
            <article className="stat-card"><div className="stat-top"><span>Completed</span><div className="stat-icon green"><CheckCircle2 size={18}/></div></div><strong>{session ? solved : "—"}</strong><small className="positive">Questions marked complete</small></article>
            <article className="stat-card"><div className="stat-top"><span>In progress</span><div className="stat-icon amber"><Activity size={18}/></div></div><strong>{session ? attempted : "—"}</strong><small>Questions you're working on</small></article>
            <article className="stat-card progress-stat"><div className="stat-top"><span>Overall progress</span><div className="stat-icon blue"><Target size={18}/></div></div><strong>{session ? percent : "—"}<small className="percent">{session ? "%" : ""}</small></strong><div className="progress-track"><div style={{width: (session ? percent : 0) + "%"}}/></div></article>
          </div>

          <section className="question-section">
            <div className="section-heading"><div><h2>{activeNav === "Progress" ? "Your learning progress" : "Question bank"}</h2><p className="muted">{session ? "Update a question's status to keep track of your learning." : "Browse the available questions. Sign in only when you want to save progress."}</p></div></div>
            <div className="filter-row">
              <div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search questions or topics…"/></div>
              <label className="select-wrap"><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}><option>All questions</option><option>Solved</option><option>Attempted</option><option>Unsolved</option></select></label>
            </div>
            <div className="table-wrap">
              <div className="table-head"><span>QUESTION</span><span>TOPICS</span><span>YOUR STATUS</span><span>OPEN</span></div>
              {loading ? <div className="empty-state">Loading questions…</div> : filtered.length ? filtered.map(q => (
                <div className="question-row" key={q.id}>
                  <div className="problem-cell"><div className="problem-icon"><Code2 size={16}/></div><div><b>{q.title}</b></div></div>
                  <div className="tag-list">{q.topics.length ? q.topics.slice(0, 4).map(t => <span key={t}>{t}</span>) : <span>General</span>}</div>
                  <div>{session ? <select className={"status-select " + q.status} value={q.status} onChange={e => updateStatus(q, e.target.value as Question["status"])}><option value="unsolved">Not started</option><option value="attempted">In progress</option><option value="solved">Completed</option></select> : <button className="text-action" onClick={() => { setAuthMode("login"); setShowAuth(true); }}>Sign in to track</button>}</div>
                  <div>{q.url ? <a className="open-link" href={q.url} target="_blank" rel="noreferrer" aria-label={"Open " + q.title}><ArrowUpRight size={17}/></a> : <span className="open-link disabled">—</span>}</div>
                </div>
              )) : <div className="empty-state"><div className="empty-icon"><BookOpen size={21}/></div><b>{query || statusFilter !== "All questions" ? "No matching questions" : "The question bank is empty"}</b><span>{query || statusFilter !== "All questions" ? "Try adjusting your search or filter." : "Questions will appear here when the workspace administrator adds them."}</span></div>}
            </div>
            <div className="table-footer"><span>Showing {filtered.length} of {total} questions</span><span><CheckCircle2 size={14}/> {session ? "Your progress is saved to your account" : "Sign-in is optional"}</span></div>
          </section>
          <footer className="page-footer"><span>QB <span className="brand-dot">.</span> · Your programming question bank</span><span>Learn one concept at a time.</span></footer>
        </div>
      </section>

      {showAuth && <div className="modal-backdrop" onClick={() => setShowAuth(false)}><section className="modal-card auth-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-heading"><div><p className="eyebrow">OPTIONAL ACCOUNT</p><h2>{authMode === "login" ? "Welcome back." : "Create your account."}</h2></div><button className="icon-btn" onClick={() => setShowAuth(false)} aria-label="Close"><X size={19}/></button></div>
        <p className="muted auth-modal-copy">You can browse QB without signing in. An account lets you save your own progress.</p>
        <form onSubmit={handleAuth} className="auth-form">
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" minLength={6} required /></label>
          {authError && <p className="error-text">{authError}</p>}
          <button className="primary-btn full-btn" disabled={loading}>{loading ? "Please wait…" : authMode === "login" ? "Sign in" : "Create account"} <ArrowUpRight size={17}/></button>
        </form>
        <p className="auth-switch">{authMode === "login" ? "New to QB?" : "Already have an account?"} <button onClick={() => { setAuthMode(authMode === "login" ? "signup" : "login"); setAuthError(""); }}>{authMode === "login" ? "Create an account" : "Sign in"}</button></p>
      </section></div>}
    </main>
  );
}
