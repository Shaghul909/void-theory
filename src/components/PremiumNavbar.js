"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Search, Heart, ShoppingBag } from "lucide-react";
import CartIcon from "@/components/CartIcon";
import AccountIcon from "@/components/AccountIcon";

const navLinks = [
  { href: "/", label: "Home", sub: "↗" },
  { href: "/t-shirts", label: "T-Shirts", sub: "↗" },
  { href: "/hoodies", label: "Hoodies", sub: "↗" },
  { href: "/about", label: "Our Story", sub: "↗" },
  { href: "/contact", label: "Contact", sub: "↗" },
];

export default function PremiumNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Scroll detection — navbar shows subtle shadow after 40px
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      {/* ── NAVBAR ───────────────────────────────────────────── */}
      <header
        className="site-header"
        style={{
          boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.18)" : "none",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <div className="navbar-inner">

          {/* LEFT: Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <span className="ham-lines" aria-hidden="true">
              <span style={{ width: "22px" }} />
              <span style={{ width: "14px" }} />
              <span style={{ width: "18px" }} />
            </span>
            <span className="nav-menu-label" style={{ fontSize: "9px", fontWeight: 600, letterSpacing: "0.22em" }}>
              MENU
            </span>
          </button>

          {/* CENTER: Brand */}
          <Link href="/" className="nav-brand" aria-label="VOID THEORY">
            VOID THEORY
          </Link>

          {/* RIGHT: Icons */}
          <div className="nav-actions-right">
            {/* Search + Wishlist — hidden on mobile, accessible via drawer */}
            <Link href="/search" aria-label="Search" className="nav-icon-desktop"><Search size={18} strokeWidth={1.5} /></Link>
            <Link href="/wishlist" aria-label="Wishlist" className="nav-icon-desktop"><Heart size={18} strokeWidth={1.5} /></Link>
            <AccountIcon />
            <CartIcon />
          </div>

        </div>
      </header>

      {/* ── OVERLAY ──────────────────────────────────────────── */}
      <div
        className={`nav-drawer-overlay${open ? " open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/* ── DRAWER ───────────────────────────────────────────── */}
      <nav
        className={`nav-drawer${open ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        aria-label="Main navigation"
      >

        {/* Top bar */}
        <div className="nav-drawer-top">
          <span className="brand-name">VOID THEORY</span>
          <button className="nav-drawer-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Main links */}
        <div className="nav-drawer-links">
          {navLinks.map(({ href, label, sub }, i) => (
            <Link
              key={href}
              href={href}
              className={`nav-drawer-link${pathname === href ? " active" : ""}`}
            >
              <span style={{
                fontSize: "9px",
                letterSpacing: "0.14em",
                color: "rgba(201,165,113,0.45)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 600,
                minWidth: "24px",
              }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ flex: 1 }}>{label}</span>
              <span style={{
                fontSize: "16px",
                color: "rgba(251,248,243,0.2)",
                transition: "color 0.2s, transform 0.2s",
              }}>
                {sub}
              </span>
            </Link>
          ))}

          {/* Divider */}
          <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "24px 0" }} />

          {/* Secondary links */}
          {[
            { href: "/track-order", label: "Track Order" },
            { href: "/search", label: "Search" },
            { href: "/wishlist", label: "Wishlist" },
            { href: "/returns-and-refunds", label: "Returns & Refunds" },
            { href: "/privacy-policy", label: "Privacy Policy" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 0",
                fontSize: "12px",
                letterSpacing: "0.14em",
                color: "rgba(251,248,243,0.45)",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.color = "rgba(251,248,243,0.9)"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(251,248,243,0.45)"}
            >
              {label.toUpperCase()}
              <span style={{ fontSize: "10px", opacity: 0.4 }}>→</span>
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="nav-drawer-footer">
          <span className="nav-drawer-urdu">وہ لباس پہنو جو تم ہو</span>
          <p style={{
            fontSize: "9px",
            letterSpacing: "0.18em",
            color: "rgba(251,248,243,0.25)",
            marginTop: "10px",
            fontFamily: "'Space Grotesk', sans-serif",
          }}>
            MADE IN PAKISTAN · EST. 2026
          </p>
        </div>

      </nav>
    </>
  );
}
