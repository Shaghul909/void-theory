"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/account";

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
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-md px-6 py-20">

        <p className="mb-3 text-xs tracking-[0.3em] text-[#98766A]">YOUR ACCOUNT</p>
        <h1 className="mb-10 text-4xl">Sign in.</h1>

        {error && (
          <div className="mb-6 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 rounded-lg">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-xs tracking-widest text-[#79564D]">
              EMAIL
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              required
              autoComplete="email"
              className="w-full h-[54px] border border-[#D9B99A] bg-transparent rounded-xl px-4 text-sm outline-none focus:border-[#4A100E] transition"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-xs tracking-widest text-[#79564D]">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              required
              autoComplete="current-password"
              className="w-full h-[54px] border border-[#D9B99A] bg-transparent rounded-xl px-4 text-sm outline-none focus:border-[#4A100E] transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-[#4A100E] py-4 text-xs tracking-widest text-white transition hover:bg-[#67231E] disabled:opacity-50"
          >
            {loading ? <><Loader2 size={15} className="animate-spin" /> SIGNING IN</> : "SIGN IN"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#79564D]">
          No account?{" "}
          <Link href="/account/signup" className="text-[#4A100E] underline underline-offset-4">
            Create one
          </Link>
        </p>

      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5EFE7]" />}>
      <LoginForm />
    </Suspense>
  );
}
