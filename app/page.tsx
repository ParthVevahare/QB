"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  Activity, ArrowUpRight, BookOpen, Bookmark, Check, CheckCircle2, ChevronDown,
  CircleHelp, Code2, Filter, Flame, LayoutDashboard, LogOut, Plus, Search,
  Settings2, Target, X
} from "lucide-react";

type Question = {
  id: string;
  title: string;
  platform: "LeetCode" | "Codeforces" | "CodeChef" | "Custom";
  difficulty: "Easy" | "Medium" | "Hard";
  topics: string[];
  url: string | null;
  created_by: string | null;
  status?: "unsolved" | "attempted" | "solved";
  notes?: string | null;
};

const platforms = ["All platforms", "LeetCode", "Codeforces", "CodeChef", "Custom"] as const;
const difficulties = ["All levels", "Easy", "Medium", "Hard"] as const;

export default function Home() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState<string>("All platforms");
  const [difficulty, setDifficulty] = useState<string>("All levels");
  const [statusFilter, setStatusFilter] = useState("All questions");
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newPlatform, setNewPlatform] = useState("LeetCode");
  const [newDifficulty, setNewDifficulty] = useState("Easy");
  const [newTopics, setNewTopics] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!supabase) { setAuthReady(true); return; }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => data.subscription.unsubscribe();
  }, []);

  const loadQuestions = useCallback(async () => {
    if (!supabase || !session?.user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("questions")
      .select("id,title,platform,difficulty,topics,url,created_by,user_progress(status,notes)")
      .order("created_at", { ascending: false });
    if (error) {
      setNotice(error.message);
    } else {
      setQuestions((data ?? []).map((q: any) => ({
        ...q,
        status: q.user_progress?.[0]?.status ?? "unsolved",
        notes: q.user_progress?.[0]?.notes ?? ""
      })));
    }
    setLoading(false);
  }, [session]);

  useEffect(() => { if (session) loadQuestions(); }, [session, loadQuestions]);

  const filtered = useMemo(() => questions.filter(q => {
    const matchesQuery = (q.title + " " + q.topics.join(" ") + " " + q.platform).toLowerCase().includes(query.toLowerCase());
    const matchesPlatform = platform === "All platforms" || q.platform === platform;
    const matchesDifficulty = difficulty === "All levels" || q.difficulty === difficulty;
    const matchesStatus = statusFilter === "All questions" ||
      (statusFilter === "Solved" && q.status === "solved") ||
      (statusFilter === "Attempted" && q.status === "attempted") ||
      (statusFilter === "Unsolved" && q.status === "unsolved");
    const matchesNav = activeNav !== "My questions" || q.created_by === session?.user.id;
    return matchesQuery && matchesPlatform && matchesDifficulty && matchesStatus && matchesNav;
  }), [questions, query, platform, difficulty, statusFilter, activeNav, session]);

  const solved = questions.filter(q => q.status === "solved").length;
  const attempted = questions.filter(q => q.status === "attempted").length;
  const total = questions.length;
  const percent = total ? Math.round((solved / total) * 100) : 0;

  async function handleAuth(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setAuthError(""); setLoading(true);
    const result = authMode === "signup"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) setAuthError(result.error.message);
    else if (authMode === "signup" && !result.data.session) setNotice("Check your email to confirm your account, then sign in.");
    setLoading(false);
  }

  async function updateStatus(question: Question, next: Question["status"]) {
    if (!supabase || !session) return;
    const { error } = await supabase.from("user_progress").upsert({
      user_id: session.user.id, question_id: question.id, status: next, updated_at: new Date().toISOString()
    }, { onConflict: "user_id,question_id" });
    if (error) setNotice(error.message);
    else setQuestions(old => old.map(q => q.id === question.id ? { ...q, status: next } : q));
  }

  async function addQuestion(e: FormEvent) {
    e.preventDefault();
    if (!supabase || !session) return;
    setSaving(true);
    const { data, error } = await supabase.from("questions").insert({
      title: newTitle.trim(), url: newUrl.trim() || null, platform: newPlatform,
      difficulty: newDifficulty, topics: newTopics.split(",").map(t => t.trim()).filter(Boolean),
      created_by: session.user.id
    }).select("id,title,platform,difficulty,topics,url,created_by").single();
    if (error) setNotice(error.message);
    else {
      setQuestions(old => [{ ...data, status: "unsolved", notes: "" }, ...old]);
      setNewTitle(""); setNewUrl(""); setNewTopics(""); setShowAdd(false);
      setNotice("Question added to your bank.");
    }
    setSaving(false);
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setQuestions([]);
  }

  if (!authReady) return <main className="loading-screen"><div className="loader" /><span>Loading QB…</span></main>;

  if (!isSupabaseConfigured) return (
    <main className="setup-screen">
      <div className="setup-card">
        <div className="brand-mark"><Code2 size={23}/></div>
        <p className="eyebrow">QB · INITIAL SETUP</p>
        <h1>Connect your workspace.</h1>
        <p className="muted">The app is ready. Add your Supabase project credentials to enable accounts and cloud-saved progress.</p>
        <div className="code-panel">
          <span>NEXT_PUBLIC_SUPABASE_URL=...</span>
          <span>NEXT_PUBLIC_SUPABASE_ANON_KEY=...</span>
        </div>
        <p className="tiny">Create a <b>.env.local</b> file using the template in the repository, then run the SQL setup script in Supabase.</p>
      </div>
    </main>
  );

  if (!session) return (
    <main className="auth-screen">
      <div className="auth-brand"><div className="brand-mark"><Code2 size={23}/></div><span>QB<span className="brand-dot">.</span></span></div>
      <section className="auth-card">
        <div className="auth-icon"><Target size={22}/></div>
        <p className="eyebrow">YOUR PRACTICE. YOUR PROGRESS.</p>
        <h1>{authMode === "login" ? "Welcome back." : "Create your account."}</h1>
        <p className="muted">{authMode === "login" ? "Pick up where you left off." : "Build a consistent problem-solving habit."}</p>
        <form onSubmit={handleAuth} className="auth-form">
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" minLength={6} required /></label>
          {authError && <p className="error-text">{authError}</p>}
          {notice && <p className="notice-text">{notice}</p>}
          <button className="primary-btn full-btn" disabled={loading}>{loading ? "Please wait…" : authMode === "login" ? "Sign in" : "Create account"} <ArrowUpRight size={17}/></button>
        </form>
        <p className="auth-switch">{authMode === "login" ? "New to QB?" : "Already have an account?"} <button onClick={() => { setAuthMode(authMode === "login" ? "signup" : "login"); setAuthError(""); }}> {authMode === "login" ? "Create an account" : "Sign in"}</button></p>
      </section>
      <p className="auth-foot">A calmer way to get better at problem solving.</p>
    </main>
  );

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="side-brand"><div className="brand-mark"><Code2 size={21}/></div><span>QB<span className="brand-dot">.</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav className="nav-list">
          <button className={activeNav === "Dashboard" ? "nav-item active" : "nav-item"} onClick={() => setActiveNav("Dashboard")}><LayoutDashboard size={17}/>Dashboard</button>
          <button className={activeNav === "Problem bank" ? "nav-item active" : "nav-item"} onClick={() => setActiveNav("Problem bank")}><BookOpen size={17}/>Problem bank</button>
          <button className={activeNav === "My questions" ? "nav-item active" : "nav-item"} onClick={() => setActiveNav("My questions")}><Code2 size={17}/>My questions</button>
        </nav>
        <div className="workspace-label second-label">YOUR ACCOUNT</div>
        <nav className="nav-list">
          <button className={activeNav === "Progress" ? "nav-item active" : "nav-item"} onClick={() => setActiveNav("Progress")}><Activity size={17}/>Progress</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="user-chip"><div className="avatar">{session.user.email?.[0]?.toUpperCase() ?? "U"}</div><div className="user-meta"><b>{session.user.email?.split("@")[0]}</b><span>{session.user.email}</span></div><button className="icon-btn" title="Sign out" onClick={signOut}><LogOut size={16}/></button></div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <b>{activeNav}</b></div>
          <div className="top-actions"><span className="live-indicator"><i/> Synced workspace</span><button className="primary-btn add-top" onClick={() => setShowAdd(true)}><Plus size={17}/> Add question</button></div>
        </header>

        <div className="page-content">
          <div className="welcome-row">
            <div><p className="eyebrow">YOUR CODING WORKSPACE</p><h1>{activeNav === "Dashboard" ? "Keep the momentum." : activeNav}</h1><p className="muted">Small steps, solved consistently. Keep moving forward.</p></div>
            <div className="date-pill"><Flame size={15}/> Practice makes progress</div>
          </div>

          {notice && <div className="notice-banner">{notice}<button onClick={() => setNotice("")}><X size={15}/></button></div>}

          <div className="stats-grid">
            <article className="stat-card"><div className="stat-top"><span>Total questions</span><div className="stat-icon purple"><BookOpen size={18}/></div></div><strong>{total}</strong><small>In your question bank</small></article>
            <article className="stat-card"><div className="stat-top"><span>Solved</span><div className="stat-icon green"><CheckCircle2 size={18}/></div></div><strong>{solved}</strong><small className="positive">{percent}% completion rate</small></article>
            <article className="stat-card"><div className="stat-top"><span>In progress</span><div className="stat-icon amber"><Activity size={18}/></div></div><strong>{attempted}</strong><small>Questions attempted</small></article>
            <article className="stat-card progress-stat"><div className="stat-top"><span>Overall progress</span><div className="stat-icon blue"><Target size={18}/></div></div><strong>{percent}<small className="percent">%</small></strong><div className="progress-track"><div style={{width: percent + "%"}}/></div></article>
          </div>

          <section className="question-section">
            <div className="section-heading"><div><h2>{activeNav === "My questions" ? "Your questions" : "Problem bank"}</h2><p className="muted">Browse, filter and update your solving status.</p></div><button className="secondary-btn" onClick={() => setShowAdd(true)}><Plus size={16}/> Add custom</button></div>
            <div className="filter-row">
              <div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search questions or topics…"/></div>
              <label className="select-wrap"><Filter size={15}/><select value={platform} onChange={e => setPlatform(e.target.value)}>{platforms.map(p => <option key={p}>{p}</option>)}</select><ChevronDown size={14}/></label>
              <label className="select-wrap"><select value={difficulty} onChange={e => setDifficulty(e.target.value)}>{difficulties.map(d => <option key={d}>{d}</option>)}</select><ChevronDown size={14}/></label>
              <label className="select-wrap"><select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>{["All questions", "Solved", "Attempted", "Unsolved"].map(s => <option key={s}>{s}</option>)}</select><ChevronDown size={14}/></label>
            </div>
            <div className="table-wrap">
              <div className="table-head"><span>PROBLEM</span><span>PLATFORM</span><span>DIFFICULTY</span><span>STATUS</span><span>OPEN</span></div>
              {loading ? <div className="empty-state">Loading your questions…</div> : filtered.length ? filtered.map(q => (
                <div className="question-row" key={q.id}>
                  <div className="problem-cell"><div className="problem-icon"><Code2 size={16}/></div><div><b>{q.title}</b><div className="tag-list">{q.topics.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div></div></div>
                  <div><span className={"platform-label " + q.platform.toLowerCase()}>{q.platform}</span></div>
                  <div><span className={"difficulty " + q.difficulty.toLowerCase()}>{q.difficulty}</span></div>
                  <div><select className={"status-select " + (q.status ?? "unsolved")} value={q.status ?? "unsolved"} onChange={e => updateStatus(q, e.target.value as Question["status"])}><option value="unsolved">Unsolved</option><option value="attempted">Attempted</option><option value="solved">Solved</option></select></div>
                  <div>{q.url ? <a className="open-link" href={q.url} target="_blank" rel="noreferrer" aria-label={"Open " + q.title}><ArrowUpRight size={17}/></a> : <span className="open-link disabled"><CircleHelp size={16}/></span>}</div>
                </div>
              )) : <div className="empty-state"><div className="empty-icon"><Bookmark size={21}/></div><b>No questions found</b><span>Try changing your filters or add a question to get started.</span><button className="secondary-btn" onClick={() => setShowAdd(true)}><Plus size={15}/> Add your first question</button></div>}
            </div>
            <div className="table-footer"><span>Showing {filtered.length} of {total} questions</span><span><Check size={14}/> Progress saves to your account</span></div>
          </section>
          <footer className="page-footer"><span>QB <span className="brand-dot">.</span> · Built for consistent practice</span><span>One problem at a time.</span></footer>
        </div>
      </section>

      {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><section className="modal-card" onClick={e => e.stopPropagation()}>
        <div className="modal-heading"><div><p className="eyebrow">GROW YOUR QUESTION BANK</p><h2>Add a question</h2></div><button className="icon-btn" onClick={() => setShowAdd(false)}><X size={19}/></button></div>
        <form className="add-form" onSubmit={addQuestion}>
          <label>Question title<input value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Two Sum" required maxLength={140}/></label>
          <label>Problem URL <span className="optional">optional</span><input type="url" value={newUrl} onChange={e => setNewUrl(e.target.value)} placeholder="https://…"/></label>
          <div className="form-two"><label>Platform<select value={newPlatform} onChange={e => setNewPlatform(e.target.value)}>{["LeetCode", "Codeforces", "CodeChef", "Custom"].map(p => <option key={p}>{p}</option>)}</select></label><label>Difficulty<select value={newDifficulty} onChange={e => setNewDifficulty(e.target.value)}>{["Easy", "Medium", "Hard"].map(d => <option key={d}>{d}</option>)}</select></label></div>
          <label>Topics <span className="optional">comma separated</span><input value={newTopics} onChange={e => setNewTopics(e.target.value)} placeholder="Arrays, Hash Map"/></label>
          <button className="primary-btn full-btn" disabled={saving}>{saving ? "Saving…" : "Save question"} <ArrowUpRight size={17}/></button>
        </form>
      </section></div>}
    </main>
  );
}