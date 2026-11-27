
import "./globals.css";

export const metadata = {
  title: "VOID THEORY | Beyond the Ordinary",
  description: "Discover the VOID THEORY collection.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
