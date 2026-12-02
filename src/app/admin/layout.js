import "../globals.css";

export const metadata = {
  title: "VOID THEORY Admin",
  description: "VOID THEORY Admin Dashboard",
  robots: "noindex, nofollow",
};

/**
 * Admin layout — completely separate from the public layout.
 * No public navbar or footer. Admin-only chrome is in each page.
 */
export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#0F0F0F] text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
