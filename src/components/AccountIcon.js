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
        <div className="absolute right-0 top-9 z-50 w-48 border border-[#D9B99A] bg-[#F5EFE7] py-1 shadow-lg">
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="block px-5 py-3 text-[11px] tracking-widest text-[#4A100E] hover:bg-[#EDE2D6] transition-colors"
          >
            MY ACCOUNT
          </Link>
          <div className="mx-4 border-t border-[#D9B99A]" />
          <button
            onClick={handleLogout}
            className="block w-full px-5 py-3 text-left text-[11px] tracking-widest text-[#79564D] hover:bg-[#EDE2D6] transition-colors"
          >
            SIGN OUT
          </button>
        </div>
      )}
    </div>
  );
}
