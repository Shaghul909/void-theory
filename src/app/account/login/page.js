"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Validate redirect — only allow relative paths
  const rawNext = searchParams.get("next") || "";
  const next = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/account";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError) {
      setError("Incorrect email or password.");
      setLoading(false);
      return;
    }

    router.push(next);
    router.refresh();
  }

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", display: "flex", alignItems: "center" }}>
      <div style={{ width: "100%", maxWidth: "420px", margin: "0 auto", padding: "60px 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <Link href="/" style={{ fontSize: "9px", letterSpacing: "0.26em", color: "var(--gold)", fontWeight: 600, display: "block", marginBottom: "24px" }}>
            ← VOID THEORY
          </Link>
          <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "10px" }}>
            YOUR ACCOUNT
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(36px, 6vw, 52px)",
            fontWeight: 400,
            color: "var(--burgundy-dark)",
            margin: 0,
            lineHeight: 1.05,
          }}>
            Sign in.
          </h1>
        </div>

        {/* Error */}
        {error && (
          <div style={{ marginBottom: "24px", padding: "14px 16px", border: "1px solid #f5c6cb", background: "#fdf0f1", fontSize: "13px", color: "#721c24" }} role="alert">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "block", fontSize: "9px", letterSpacing: "0.22em", color: "#79564D", marginBottom: "8px", fontWeight: 600 }}>
              EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              required
              autoComplete="email"
              style={{
                width: "100%", height: "52px", border: "1px solid var(--beige)", borderRadius: "2px",
                background: "white", padding: "0 16px", fontSize: "14px", color: "var(--ink)",
                outline: "none", fontFamily: "'Space Grotesk', sans-serif", boxSizing: "border-box",
                transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "var(--burgundy-dark)"}
              onBlur={e => e.target.style.borderColor = "var(--beige)"}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "9px", letterSpacing: "0.22em", color: "#79564D", marginBottom: "8px", fontWeight: 600 }}>
              PASSWORD
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              required
              autoComplete="current-password"
              style={{
                width: "100%", height: "52px", border: "1px solid var(--beige)", borderRadius: "2px",
                background: "white", padding: "0 16px", fontSize: "14px", color: "var(--ink)",
                outline: "none", fontFamily: "'Space Grotesk', sans-serif", boxSizing: "border-box",
                transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = "var(--burgundy-dark)"}
              onBlur={e => e.target.style.borderColor = "var(--beige)"}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              height: "52px", background: "var(--burgundy-dark)", color: "var(--cream)",
              border: "none", fontSize: "10px", letterSpacing: "0.2em", fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.6 : 1,
              fontFamily: "'Space Grotesk', sans-serif", display: "flex", alignItems: "center",
              justifyContent: "center", gap: "8px", transition: "background 0.2s", marginTop: "8px",
            }}
          >
            {loading ? <><Loader2 size={15} className="animate-spin" /> SIGNING IN</> : "SIGN IN"}
          </button>
        </form>

        <p style={{ marginTop: "28px", textAlign: "center", fontSize: "13px", color: "#79564D" }}>
          No account?{" "}
          <Link href="/account/signup" style={{ color: "var(--burgundy-dark)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
            Create one
          </Link>
        </p>

      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--cream)" }} />}>
      <LoginForm />
    </Suspense>
  );
}
