"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  // Reset on route change
  useEffect(() => {
    setProgress(0);
    setVisible(false);
  }, [pathname]);

  // Track scroll progress
  useEffect(() => {
    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = (scrollTop / docHeight) * 100;
      setProgress(pct);
      setVisible(scrollTop > 60);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: `${progress}%`,
        height: "2px",
        background: "var(--gold)",
        zIndex: 9999,
        transition: "width 0.1s linear",
        opacity: visible ? 1 : 0,
        pointerEvents: "none",
      }}
    />
  );
}
