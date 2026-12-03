"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";
import { useAuth } from "@/lib/authContext";
import { supabase } from "@/lib/supabase";

export default function AccountIcon() {
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const router = useRouter();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  if (loading) {
    return (
      <div className="h-5 w-5 rounded-full bg-[#D9B99A] opacity-40 animate-pulse" />
    );
  }

  // Not logged in — show link to login
  if (!user) {
    return (
      <Link
        href="/account/login"
        aria-label="Sign in"
        className="transition-opacity hover:opacity-60"
      >
        <User size={20} strokeWidth={1.5} />
      </Link>
    );
  }

  // Logged in — show dropdown
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        className="transition-opacity hover:opacity-60"
      >
        <User size={20} strokeWidth={1.5} />
      </button>

      {open && (
        <div style={{
          position: "absolute",
          right: 0,
          top: "44px",
          width: "180px",
          background: "var(--burgundy-deep)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          zIndex: 50,
        }}>
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            style={{
              display: "block",
              padding: "14px 18px",
              fontSize: "9px",
              letterSpacing: "0.2em",
              fontWeight: 600,
              color: "var(--cream)",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.65"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            MY ACCOUNT
          </Link>
          <button
            onClick={handleLogout}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "14px 18px",
              fontSize: "9px",
              letterSpacing: "0.2em",
              fontWeight: 600,
              color: "rgba(251,248,243,0.55)",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Space Grotesk', sans-serif",
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => e.currentTarget.style.color = "var(--cream)"}
            onMouseLeave={e => e.currentTarget.style.color = "rgba(251,248,243,0.55)"}
          >
            SIGN OUT
          </button>
        </div>
      )}
    </div>
  );
}
