"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/authContext";
import { Loader2 } from "lucide-react";

export default function EditProfilePage() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    if (authLoading) return;
    if (!user) { router.push("/account/login"); return; }

    supabase.from("customers").select("full_name, phone").eq("id", user.id).single()
      .then(({ data }) => {
        if (data) { setFullName(data.full_name || ""); setPhone(data.phone || ""); }
      });
  }, [user, authLoading, router]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    const { error } = await supabase.from("customers")
      .upsert({ id: user.id, full_name: fullName.trim(), phone: phone.trim() });

    setSaving(false);
    setMessage(error
      ? { type: "error", text: "Failed to save. Please try again." }
      : { type: "success", text: "Profile saved." }
    );
  }

  if (authLoading) return <div style={{ minHeight: "100vh", background: "var(--cream)" }} />;

  const inputStyle = {
    width: "100%", height: "52px", border: "1px solid var(--beige)", borderRadius: "2px",
    background: "white", padding: "0 16px", fontSize: "14px", color: "var(--ink)",
    outline: "none", fontFamily: "'Space Grotesk', sans-serif", boxSizing: "border-box",
    transition: "border-color 0.2s",
  };

  const labelStyle = {
    display: "block", fontSize: "9px", letterSpacing: "0.22em",
    color: "#79564D", marginBottom: "8px", fontWeight: 600,
  };

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--burgundy-dark)" }}>
      <div style={{ maxWidth: "420px", margin: "0 auto", padding: "60px 24px 80px" }}>

        <Link href="/account" style={{ fontSize: "9px", letterSpacing: "0.22em", color: "#98766A", display: "inline-block", marginBottom: "36px" }}>
          ← BACK TO ACCOUNT
        </Link>

        <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "10px" }}>YOUR ACCOUNT</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 6vw, 52px)", fontWeight: 400, margin: "0 0 40px", lineHeight: 1.05 }}>
          Edit profile.
        </h1>

        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

          <div>
            <label style={labelStyle}>FULL NAME</label>
            <input
              type="text" value={fullName} onChange={(e) => setFullName(e.target.value)}
              autoComplete="name" style={inputStyle}
              onFocus={e => e.target.style.borderColor = "var(--burgundy-dark)"}
              onBlur={e => e.target.style.borderColor = "var(--beige)"}
            />
          </div>

          <div>
            <label style={labelStyle}>EMAIL</label>
            <input
              type="email" value={user?.email || ""} readOnly
              style={{ ...inputStyle, background: "var(--warm-cream)", color: "#98766A", cursor: "default" }}
              aria-readonly="true"
            />
            <p style={{ fontSize: "11px", color: "#98766A", marginTop: "5px" }}>Email cannot be changed.</p>
          </div>

          <div>
            <label style={labelStyle}>PHONE NUMBER</label>
            <input
              type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
              placeholder="03XX XXXXXXX" autoComplete="tel" style={inputStyle}
              onFocus={e => e.target.style.borderColor = "var(--burgundy-dark)"}
              onBlur={e => e.target.style.borderColor = "var(--beige)"}
            />
          </div>

          {message.text && (
            <div style={{
              padding: "14px 16px", fontSize: "13px",
              border: `1px solid ${message.type === "error" ? "#f5c6cb" : "var(--beige)"}`,
              background: message.type === "error" ? "#fdf0f1" : "var(--warm-cream)",
              color: message.type === "error" ? "#721c24" : "var(--burgundy-dark)",
            }} role={message.type === "error" ? "alert" : "status"}>
              {message.text}
            </div>
          )}

          <button
            type="submit" disabled={saving}
            style={{
              height: "52px", background: "var(--burgundy-dark)", color: "var(--cream)", border: "none",
              fontSize: "10px", letterSpacing: "0.2em", fontWeight: 600, marginTop: "8px",
              cursor: saving ? "not-allowed" : "pointer", opacity: saving ? 0.6 : 1,
              fontFamily: "'Space Grotesk', sans-serif", display: "flex", alignItems: "center",
              justifyContent: "center", gap: "8px",
            }}
          >
            {saving ? <><Loader2 size={15} className="animate-spin" /> SAVING</> : "SAVE CHANGES"}
          </button>

        </form>
      </div>
    </main>
  );
}
