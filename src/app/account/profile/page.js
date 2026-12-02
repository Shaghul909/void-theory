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

    supabase
      .from("customers")
      .select("full_name, phone")
      .eq("id", user.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setFullName(data.full_name || "");
          setPhone(data.phone || "");
        }
      });
  }, [user, authLoading, router]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });

    const { error } = await supabase
      .from("customers")
      .upsert({ id: user.id, full_name: fullName.trim(), phone: phone.trim() });

    setSaving(false);

    if (error) {
      setMessage({ type: "error", text: "Failed to save. Please try again." });
    } else {
      setMessage({ type: "success", text: "Profile saved." });
    }
  }

  if (authLoading) return <div className="min-h-screen bg-[#F5EFE7]" />;

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-md px-6 py-16">

        <div className="mb-8 flex items-center gap-3">
          <Link href="/account" className="text-xs text-[#98766A] hover:text-[#4A100E]">
            ← Account
          </Link>
        </div>

        <p className="mb-2 text-xs tracking-[0.3em] text-[#98766A]">YOUR ACCOUNT</p>
        <h1 className="mb-10 text-4xl">Edit profile.</h1>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">FULL NAME</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoComplete="name"
              className="w-full h-[54px] border border-[#D9B99A] bg-transparent rounded-xl px-4 text-sm outline-none focus:border-[#4A100E] transition"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">EMAIL</label>
            <input
              type="email"
              value={user?.email || ""}
              readOnly
              className="w-full h-[54px] border border-[#D9B99A] bg-transparent rounded-xl px-4 text-sm text-[#98766A] outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#79564D]">PHONE NUMBER</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="03XX XXXXXXX"
              autoComplete="tel"
              className="w-full h-[54px] border border-[#D9B99A] bg-transparent rounded-xl px-4 text-sm outline-none focus:border-[#4A100E] transition"
            />
          </div>

          {message.text && (
            <div className={`rounded-lg border px-4 py-3 text-sm ${
              message.type === "error"
                ? "border-red-300 bg-red-50 text-red-700"
                : "border-[#D9B99A] bg-[#EDE2D6] text-[#4A100E]"
            }`}>
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 bg-[#4A100E] py-4 text-xs tracking-widest text-white transition hover:bg-[#67231E] disabled:opacity-50"
          >
            {saving ? <><Loader2 size={15} className="animate-spin" /> SAVING</> : "SAVE CHANGES"}
          </button>
        </form>

      </div>
    </main>
  );
}
