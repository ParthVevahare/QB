"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import { PasswordField } from "@/components/password-field";
import { supabase } from "@/lib/supabase";

export default function ResetPasswordPage() {
  const [authReady, setAuthReady] = useState(false);
  const [hasSession, setHasSession] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [updated, setUpdated] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setHasSession(Boolean(data.session));
      setAuthReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setHasSession(Boolean(session));
      setAuthReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setError("");
    if (password !== confirmation) {
      setError("Those passwords don’t match.");
      return;
    }

    setSaving(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) setError(updateError.message);
    else setUpdated(true);
    setSaving(false);
  }

  return (
    <main className="reset-screen">
      <section className="setup-card reset-card" aria-labelledby="reset-title">
        <div className="brand-mark" aria-hidden="true"><Code2 size={20} /></div>
        <p className="modal-context">Account security</p>
        <h1 id="reset-title">Choose a new password</h1>

        {!authReady ? (
          <div className="loading-screen reset-loading" role="status">
            <div className="loader" aria-hidden="true" />
            <span>Checking your reset link…</span>
          </div>
        ) : updated ? (
          <div className="reset-message" role="status">
            <p>Your password has been updated.</p>
            <Link href="/" className="primary-btn">
              Return to the question bank <ArrowUpRight size={16} />
            </Link>
          </div>
        ) : hasSession ? (
          <form onSubmit={updatePassword} className="auth-form reset-form">
            <PasswordField
              id="new-password"
              label="New password"
              value={password}
              onChange={setPassword}
              placeholder="At least 6 characters"
              autoComplete="new-password"
              minLength={6}
            />
            <PasswordField
              id="confirm-password"
              label="Confirm new password"
              value={confirmation}
              onChange={setConfirmation}
              placeholder="Enter it again"
              autoComplete="new-password"
              minLength={6}
            />
            {error && <p className="error-text" role="alert">{error}</p>}
            <button className="primary-btn full-btn" disabled={saving}>
              {saving ? "Updating…" : "Update password"}
              <ArrowUpRight size={16} />
            </button>
          </form>
        ) : (
          <div className="reset-message">
            <p className="muted">This reset link is invalid or expired. Return to sign in to request a new one.</p>
            <Link href="/" className="secondary-btn">Back to the question bank</Link>
          </div>
        )}
      </section>
    </main>
  );
}
