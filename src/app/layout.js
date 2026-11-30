
import "./globals.css";
import Link from "next/link";
import CartIcon from "@/components/CartIcon";
import {
  Search,
  Heart,
} from "lucide-react";

export const metadata = {
  title: "VOID THEORY | Beyond the Ordinary",
  description: "Discover the VOID THEORY collection.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Announcement Banner */}
        <div className="w-full bg-[#4A100E] px-4 py-4 text-center text-sm font-medium tracking-[0.2em] text-[#F5EFE7]">
          VOID THEORY · BEYOND THE ORDINARY · MADE IN PAKISTAN
        </div>

        {/* Global Navigation */}
        <header className="w-full border-b border-[#D9B99A] bg-[#F5EFE7]">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12">

            {/* Brand Name */}
            <Link
              href="/"
              className="text-xl font-semibold tracking-[0.18em] text-[#4A100E] md:text-2xl"
            >
              VOID THEORY
            </Link>

            {/* Navigation Links */}
            <nav className="hidden items-center gap-8 md:flex">
              <Link href="/" className="text-xs tracking-widest text-[#4A100E] hover:opacity-60">
                HOME
              </Link>
              <Link href="/t-shirts" className="text-xs tracking-widest text-[#4A100E] hover:opacity-60">
                T-SHIRTS
              </Link>
              <Link href="/hoodies" className="text-xs tracking-widest text-[#4A100E] hover:opacity-60">
                HOODIES
              </Link>
              <Link href="/about" className="text-xs tracking-widest text-[#4A100E] hover:opacity-60">
                ABOUT
              </Link>
              <Link href="/contact" className="text-xs tracking-widest text-[#4A100E] hover:opacity-60">
                CONTACT
              </Link>
            </nav>

            {/* Action Icons */}
            <div className="flex items-center gap-5 text-[#4A100E]">
              <Link
                href="/search"
                aria-label="Search"
                className="transition-opacity hover:opacity-60"
              >
                <Search size={20} strokeWidth={1.5} />
              </Link>

              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="transition-opacity hover:opacity-60"
              >
                <Heart size={20} strokeWidth={1.5} />
              </Link>

              <CartIcon />
            </div>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex items-center justify-center gap-5 overflow-x-auto border-t border-[#D9B99A] px-4 py-3 md:hidden">
            <Link href="/" className="whitespace-nowrap text-[10px] tracking-widest text-[#4A100E]">HOME</Link>
            <Link href="/t-shirts" className="whitespace-nowrap text-[10px] tracking-widest text-[#4A100E]">T-SHIRTS</Link>
            <Link href="/hoodies" className="whitespace-nowrap text-[10px] tracking-widest text-[#4A100E]">HOODIES</Link>
            <Link href="/about" className="whitespace-nowrap text-[10px] tracking-widest text-[#4A100E]">ABOUT</Link>
            <Link href="/contact" className="whitespace-nowrap text-[10px] tracking-widest text-[#4A100E]">CONTACT</Link>
          </nav>
        </header>

        {children}
      </body>
    </html>
  );
}
