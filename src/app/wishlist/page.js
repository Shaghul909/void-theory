
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("void-theory-wishlist") || "[]"
    );
    setWishlist(saved);
  }, []);

  function removeItem(id) {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);

    localStorage.setItem(
      "void-theory-wishlist",
      JSON.stringify(updated)
    );
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <header className="border-b border-[#D9B99A] px-6 py-5">
        <Link href="/" className="text-2xl font-bold tracking-widest">
          VOID THEORY
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="mb-3 text-sm tracking-[0.25em]">
          YOUR COLLECTION
        </p>

        <h1 className="mb-4 text-4xl font-semibold">
          Your Wishlist
        </h1>

        <p className="mb-12 text-[#765B54]">
          Products you've saved for later.
        </p>

        {wishlist.length === 0 ? (
          <div className="border border-[#D9B99A] px-6 py-20 text-center">
            <h2 className="mb-3 text-2xl">
              Your wishlist is empty
            </h2>

            <p className="mb-8 text-[#765B54]">
              Save your favourite pieces and find them here.
            </p>

            <Link
              href="/t-shirts"
              style={{
                display: "inline-block",
                backgroundColor: "#4A100E",
                color: "#FFFFFF",
                padding: "16px 32px",
                fontSize: "14px",
              }}
            >
              EXPLORE COLLECTION
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((item) => (
              <div key={item.id} className="border border-[#D9B99A]">
                <Link href={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </Link>

                <div className="p-5">
                  <h2 className="text-lg font-medium">
                    {item.name}
                  </h2>

                  <p className="mt-2">
                    Rs. {Number(item.price).toLocaleString("en-PK")}
                  </p>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-5 w-full border border-[#4A100E] py-3 text-xs tracking-widest hover:bg-[#4A100E] hover:text-white"
                  >
                    REMOVE FROM WISHLIST
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
