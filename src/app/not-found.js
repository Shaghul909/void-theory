import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "70vh", background: "var(--cream)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "60px 24px", textAlign: "center" }}>

      <p style={{ fontSize: "9px", letterSpacing: "0.4em", color: "#98766A", marginBottom: "16px" }}>404</p>

      <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(48px, 8vw, 80px)", fontWeight: 400, color: "var(--burgundy-dark)", margin: "0 0 16px", lineHeight: 1.05 }}>
        Not found.
      </h1>

      <p style={{ maxWidth: "340px", fontSize: "14px", lineHeight: 1.9, color: "#79564D", marginBottom: "40px" }}>
        This page doesn't exist or has been moved.
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
        <Link
          href="/"
          style={{
            padding: "14px 32px", background: "var(--burgundy-dark)", color: "var(--cream)",
            fontSize: "10px", letterSpacing: "0.18em", fontWeight: 600,
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          GO HOME
        </Link>
        <Link
          href="/t-shirts"
          style={{
            padding: "14px 32px", background: "transparent", color: "var(--burgundy-dark)",
            border: "1px solid var(--burgundy-dark)", fontSize: "10px",
            letterSpacing: "0.18em", fontWeight: 600, fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          SHOP NOW
        </Link>
      </div>

    </main>
  );
}
