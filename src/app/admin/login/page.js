"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/admin/orders";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (authError || !data.session) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    // Store tokens in cookies for middleware
    const { access_token, refresh_token } = data.session;
    document.cookie = `sb-access-token=${access_token}; path=/; max-age=3600; SameSite=Lax`;
    document.cookie = `sb-refresh-token=${refresh_token}; path=/; max-age=86400; SameSite=Lax`;

    router.push(next);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0F0F0F] px-5">
      <div className="w-full max-w-sm">

        {/* Brand */}
        <div className="mb-10 text-center">
          <p className="text-xs tracking-[0.4em] text-[#666]">
            VOID THEORY
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-widest">
            ADMIN
          </h1>
        </div>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-lg border border-red-800 bg-red-950 px-4 py-3 text-sm text-red-400"
          >
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-xs tracking-widest text-[#999]"
            >
              EMAIL
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs tracking-widest text-[#999]"
            >
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9B99A] py-3 text-sm font-semibold tracking-widest text-[#0F0F0F] transition hover:bg-[#c9a98a] disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                SIGNING IN…
              </>
            ) : (
              "SIGN IN"
            )}
          </button>
        </form>

      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0F0F0F]" />}>
      <LoginForm />
    </Suspense>
  );
}
