import "../globals.css";

export const metadata = {
  title: "VOID THEORY Admin",
  robots: "noindex, nofollow",
};

/**
 * Admin layout — overrides the root public layout visually.
 * Cannot use its own <html><body> (Next.js App Router restriction),
 * so we wrap in a full-screen div that resets all styling to dark theme.
 */
export default function AdminLayout({ children }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#0F0F0F",
        color: "#ffffff",
        overflow: "auto",
        fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {children}
    </div>
  );
}
