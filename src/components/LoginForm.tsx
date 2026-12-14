"use client";
import { useState, type FormEvent } from "react";
import { authClient } from "./auth-client";

export function LoginForm() {
  const [isNew, setIsNew] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true); setError("");
    const { error } = isNew
      ? await authClient.signUp.email({ name: f.name.trim(), email: f.email, password: f.password })
      : await authClient.signIn.email({ email: f.email, password: f.password });
    if (error) { setError(error.message ?? "That did not work. Please try again."); setBusy(false); }
    else location.assign(isNew ? "/learn/c/beginner" : "/");
  };
  return (
    <form onSubmit={submit} method="post">
      <h1>{isNew ? "Create your account" : "Sign in"}</h1>
      <p className="muted">{isNew ? "Your account saves your progress. Everything stays on this computer." : "Continue where you stopped."}</p>
      {isNew && <label>Your name<input type="text" name="name" required maxLength={60} autoComplete="name" /></label>}
      <label>Email<input type="email" name="email" required autoComplete="email" /></label>
      <label>Password<input type="password" name="password" required minLength={8} autoComplete={isNew ? "new-password" : "current-password"} />{isNew && <span className="small muted" style={{ fontWeight: 400 }}>At least 8 characters</span>}</label>
      {error && <div className="tip error" role="alert" style={{ marginBottom: "1rem" }}><b>{error}</b></div>}
      <button className="btn main" disabled={busy}>{busy ? "One moment…" : isNew ? "Create account" : "Sign in"}</button>
      <p><button type="button" className="btn quiet" onClick={() => { setIsNew(!isNew); setError(""); }}>{isNew ? "I already have an account" : "Create a new account"}</button></p>
    </form>
  );
}
