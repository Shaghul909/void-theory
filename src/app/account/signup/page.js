"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  function update(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setServerError("");
  }

  function validate() {
    const newErrors = {};
    if (!form.fullName.trim()) newErrors.fullName = "Name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Valid email required.";
    }
    const phone = form.phone.replace(/[\s-]/g, "");
    if (!phone || !/^(03\d{9}|\+?923\d{9}|00923\d{9})$/.test(phone)) {
      newErrors.phone = "Valid Pakistani mobile number required.";
    }
    if (!form.password || form.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }
    if (form.password !== form.confirm) {
      newErrors.confirm = "Passwords do not match.";
    }
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    // Create Supabase Auth user
    const { data, error: signupError } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
    });

    if (signupError) {
      setServerError(signupError.message);
      setLoading(false);
      return;
    }

    // Save profile to customers table
    if (data.user) {
      await supabase.from("customers").insert({
        id: data.user.id,
        full_name: form.fullName.trim(),
        phone: form.phone.replace(/[\s-]/g, ""),
      });
    }

    router.push("/account?welcome=1");
  }

  function inputClass(field) {
    return `w-full h-[54px] border ${
      errors[field] ? "border-red-400" : "border-[#D9B99A]"
    } bg-transparent rounded-xl px-4 text-sm outline-none focus:border-[#4A100E] transition`;
  }

  function FieldError({ field }) {
    if (!errors[field]) return null;
    return <p className="mt-1.5 text-xs text-red-600">{errors[field]}</p>;
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-md px-6 py-20">

        <p className="mb-3 text-xs tracking-[0.3em] text-[#98766A]">YOUR ACCOUNT</p>
        <h1 className="mb-2 text-4xl">Create account.</h1>
        <p className="mb-10 text-sm text-[#79564D]">
          Save your details for faster checkout. Guest checkout is always available.
        </p>

        {serverError && (
          <div className="mb-6 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 rounded-lg">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">FULL NAME</label>
            <input
              type="text"
              name="fullName"
              value={form.fullName}
              onChange={update}
              autoComplete="name"
              className={inputClass("fullName")}
            />
            <FieldError field="fullName" />
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">EMAIL</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={update}
              autoComplete="email"
              className={inputClass("email")}
            />
            <FieldError field="email" />
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">PHONE NUMBER</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={update}
              placeholder="03XX XXXXXXX"
              autoComplete="tel"
              className={inputClass("phone")}
            />
            <FieldError field="phone" />
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">PASSWORD</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={update}
              autoComplete="new-password"
              className={inputClass("password")}
            />
            <FieldError field="password" />
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">CONFIRM PASSWORD</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={update}
              autoComplete="new-password"
              className={inputClass("confirm")}
            />
            <FieldError field="confirm" />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-[#4A100E] py-4 text-xs tracking-widest text-white transition hover:bg-[#67231E] disabled:opacity-50"
          >
            {loading ? <><Loader2 size={15} className="animate-spin" /> CREATING ACCOUNT</> : "CREATE ACCOUNT"}
          </button>

        </form>

        <p className="mt-8 text-center text-sm text-[#79564D]">
          Already have an account?{" "}
          <Link href="/account/login" className="text-[#4A100E] underline underline-offset-4">
            Sign in
          </Link>
        </p>

      </div>
    </main>
  );
}
