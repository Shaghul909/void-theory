import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5EFE7] px-6 text-center text-[#4A100E]">

      <p className="mb-4 text-xs tracking-[0.4em] text-[#98766A]">404</p>

      <h1
        className="mb-4 font-serif text-5xl md:text-7xl"
        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}
      >
        Not found.
      </h1>

      <p className="mb-10 max-w-sm text-sm leading-7 text-[#79564D]">
        This page doesn't exist or has been moved.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="bg-[#4A100E] px-8 py-4 text-xs tracking-widest text-white transition hover:bg-[#67231E]"
        >
          GO HOME
        </Link>
        <Link
          href="/t-shirts"
          className="border border-[#4A100E] px-8 py-4 text-xs tracking-widest transition hover:bg-[#4A100E] hover:text-white"
        >
          SHOP NOW
        </Link>
      </div>

    </main>
  );
}
