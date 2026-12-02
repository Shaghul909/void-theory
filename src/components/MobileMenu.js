"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/t-shirts", label: "T-Shirts" },
  { href: "/hoodies", label: "Hoodies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      {/* Hamburger button — only visible on mobile */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="md:hidden transition-opacity hover:opacity-60"
      >
        <Menu size={22} strokeWidth={1.5} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-[200] bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed left-0 top-0 z-[201] h-full w-72 bg-[#F5EFE7] shadow-xl transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-[#D9B99A] px-6 py-5">
          <span className="text-sm font-semibold tracking-[0.18em] text-[#4A100E]">
            VOID THEORY
          </span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="text-[#4A100E] transition-opacity hover:opacity-60"
          >
            <X size={22} strokeWidth={1.5} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="px-6 py-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block border-b border-[#EDE2D6] py-4 text-sm tracking-widest transition-opacity hover:opacity-60 ${
                pathname === href ? "font-semibold text-[#4A100E]" : "text-[#4A100E]"
              }`}
            >
              {label.toUpperCase()}
            </Link>
          ))}
        </nav>

        {/* Account links */}
        <div className="px-6">
          <Link
            href="/account"
            className="block py-3 text-xs tracking-widest text-[#79564D] hover:text-[#4A100E] transition-colors"
          >
            MY ACCOUNT
          </Link>
          <Link
            href="/wishlist"
            className="block py-3 text-xs tracking-widest text-[#79564D] hover:text-[#4A100E] transition-colors"
          >
            WISHLIST
          </Link>
        </div>
      </div>
    </>
  );
}
