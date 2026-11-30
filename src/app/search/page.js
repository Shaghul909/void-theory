
"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, X, ArrowUpDown } from "lucide-react";

const products = [
  {
    name: "Khuwaaish Graphic Tee",
    price: 2490,
    image: "/images/khuwaaish-product.jpeg",
    slug: "khuwaaish",
    category: "THE URDU SERIES",
    keywords: ["t-shirt", "t-shirts", "shirt", "shirts", "tee", "tees", "urdu series", "khuwaaish"],
  },
  {
    name: "Sabr Graphic Tee",
    price: 2490,
    image: "/images/sabr-product.jpeg",
    slug: "sabr",
    category: "THE URDU SERIES",
    keywords: ["t-shirt", "t-shirts", "shirt", "shirts", "tee", "tees", "urdu series", "sabr"],
  },
];

const popularSearches = ["T-shirts", "Khuwaaish", "Sabr", "Urdu Series"];

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = products
    .filter((product) => {
      const term = searchTerm.trim().toLowerCase();

      if (!term) return true;

      const searchableText = [
        product.name,
        product.category,
        ...product.keywords,
      ].join(" ").toLowerCase();

      return searchableText.includes(term);
    })
    .sort((a, b) => {
      if (sortBy === "low") return a.price - b.price;
      if (sortBy === "high") return b.price - a.price;
      return 0;
    });

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:px-12 md:pt-24">

        <div className="mb-10">
          <p className="mb-5 text-[10px] tracking-[0.25em] text-[#98766A]">
            VOID THEORY / SEARCH
          </p>

          <h1 className="font-serif text-5xl md:text-6xl">
            Search.
          </h1>

          <p className="mt-3 text-sm text-[#79564D]">
            Find something that speaks to you.
          </p>
        </div>

        <div className="flex max-w-4xl items-center gap-4 border-b border-[#4A100E] pb-5">
          <Search size={23} strokeWidth={1.5} />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="What are you looking for?"
            className="w-full bg-transparent text-base outline-none placeholder:text-[#A68B7F] md:text-lg"
            autoComplete="off"
          />

          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="transition-opacity hover:opacity-50"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {!searchTerm && (
          <div className="mt-8">
            <p className="mb-4 text-[10px] tracking-[0.2em] text-[#98766A]">
              POPULAR SEARCHES
            </p>

            <div className="flex flex-wrap gap-3">
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchTerm(term)}
                  className="border border-[#D9B99A] px-5 py-3 text-xs transition duration-300 hover:bg-[#4A100E] hover:text-white"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        <section className="mt-16">

          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            {searchTerm ? (
              <div>
                <h2 className="font-serif text-3xl">
                  Search results.
                </h2>
                <p className="mt-2 text-xs text-[#98766A]">
                  {filteredProducts.length} products found
                </p>
              </div>
            ) : (
              <div>
                <p className="text-xs text-[#98766A]">
                  {filteredProducts.length} products available
                </p>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <div className="flex items-center gap-2">
                <ArrowUpDown size={15} />

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-xs outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                </select>
              </div>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
              {filteredProducts.map((product) => (
                <Link
                  href={`/product/${product.slug}`}
                  key={product.slug}
                  className="group"
                >
                  <div className="overflow-hidden bg-[#E9DED2]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-4">
                    <p className="mb-2 text-[9px] tracking-[0.2em] text-[#98766A]">
                      {product.category}
                    </p>

                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-sm font-medium">
                        {product.name}
                      </h3>

                      <span className="text-sm">
                        Rs. {product.price.toLocaleString("en-PK")}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="border-t border-[#D9B99A] py-20 text-center">
              <h3 className="font-serif text-3xl">
                No pieces found.
              </h3>

              <p className="mt-3 text-sm text-[#98766A]">
                Try another search or explore our collection.
              </p>

              <button
                onClick={() => setSearchTerm("")}
                className="mt-7 bg-[#4A100E] px-8 py-4 text-xs tracking-widest text-white transition hover:bg-[#70251F]"
              >
                CLEAR SEARCH
              </button>
            </div>
          )}

        </section>
      </section>
    </main>
  );
}
