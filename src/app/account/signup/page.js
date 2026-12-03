"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Loader2 } from "lucide-react";

const inputStyle = (hasError) => ({
  width: "100%", height: "52px",
  border: `1px solid ${hasError ? "#f5c6cb" : "var(--beige)"}`,
  borderRadius: "2px", background: "white",
  padding: "0 16px", fontSize: "14px", color: "var(--ink)",
  outline: "none", fontFamily: "'Space Grotesk', sans-serif",
  boxSizing: "border-box", transition: "border-color 0.2s",
});

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirm: "" });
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
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Name is required.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required.";
    const phone = form.phone.replace(/[\s-]/g, "");
    if (!phone || !/^(03\d{9}|\+?923\d{9}|00923\d{9})$/.test(phone)) e.phone = "Valid Pakistani mobile number required.";
    if (!form.password || form.password.length < 8) e.password = "Minimum 8 characters.";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match.";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);
    const { data, error: signupError } = await supabase.auth.signUp({
      email: form.email.trim(),
      password: form.password,
    });

    if (signupError) {
      setServerError(signupError.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      await supabase.from("customers").insert({
        id: data.user.id,
        full_name: form.fullName.trim(),
        phone: form.phone.replace(/[\s-]/g, ""),
      });
    }

    router.push("/account?welcome=1");
  }

  const labelStyle = { display: "block", fontSize: "9px", letterSpacing: "0.22em", color: "#79564D", marginBottom: "8px", fontWeight: 600 };
  const errorStyle = { fontSize: "11px", color: "#721c24", marginTop: "6px" };

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", display: "flex", alignItems: "center" }}>
      <div style={{ width: "100%", maxWidth: "420px", margin: "0 auto", padding: "60px 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <Link href="/" style={{ fontSize: "9px", letterSpacing: "0.26em", color: "var(--gold)", fontWeight: 600, display: "block", marginBottom: "24px" }}>
            ← VOID THEORY
          </Link>
          <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "10px" }}>YOUR ACCOUNT</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 52px)", fontWeight: 400, color: "var(--burgundy-dark)", margin: "0 0 10px", lineHeight: 1.05 }}>
            Create account.
          </h1>
          <p style={{ fontSize: "13px", color: "#79564D", lineHeight: 1.7, margin: 0 }}>
            Save your details for faster checkout. Guest checkout is always available.
          </p>
        </div>

        {serverError && (
          <div style={{ marginBottom: "24px", padding: "14px 16px", border: "1px solid #f5c6cb", background: "#fdf0f1", fontSize: "13px", color: "#721c24" }} role="alert">
            {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

          {[
            { label: "FULL NAME", name: "fullName", type: "text", autocomplete: "name", placeholder: "" },
            { label: "EMAIL", name: "email", type: "email", autocomplete: "email", placeholder: "" },
            { label: "PHONE NUMBER", name: "phone", type: "tel", autocomplete: "tel", placeholder: "03XX XXXXXXX" },
            { label: "PASSWORD", name: "password", type: "password", autocomplete: "new-password", placeholder: "" },
            { label: "CONFIRM PASSWORD", name: "confirm", type: "password", autocomplete: "new-password", placeholder: "" },
          ].map(({ label, name, type, autocomplete, placeholder }) => (
            <div key={name}>
              <label style={labelStyle}>{label}</label>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={update}
                autoComplete={autocomplete}
                placeholder={placeholder}
                style={inputStyle(!!errors[name])}
                onFocus={e => e.target.style.borderColor = "var(--burgundy-dark)"}
                onBlur={e => e.target.style.borderColor = errors[name] ? "#f5c6cb" : "var(--beige)"}
              />
              {errors[name] && <p style={errorStyle}>{errors[name]}</p>}
            </div>
          ))}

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
            {loading ? <><Loader2 size={15} className="animate-spin" />CREATING ACCOUNT</> : "CREATE ACCOUNT"}
          </button>

        </form>

        <p style={{ marginTop: "28px", textAlign: "center", fontSize: "13px", color: "#79564D" }}>
          Already have an account?{" "}
          <Link href="/account/login" style={{ color: "var(--burgundy-dark)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
            Sign in
          </Link>
        </p>

      </div>
    </main>
  );
}
