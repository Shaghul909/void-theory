
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("void-theory-wishlist") || "[]"
      );

      setWishlist(saved);

      const sizes = {};
      saved.forEach((item) => {
        sizes[item.id] = "M";
      });

      setSelectedSizes(sizes);
    } catch {
      setWishlist([]);
    }
  }, []);

  function removeItem(id) {
    const updated = wishlist.filter((item) => item.id !== id);

    setWishlist(updated);

    localStorage.setItem(
      "void-theory-wishlist",
      JSON.stringify(updated)
    );
  }

  function moveToCart(item) {
    const size = selectedSizes[item.id] || "M";

    const cart = JSON.parse(
      localStorage.getItem("void-theory-cart") || "[]"
    );

    const existingItem = cart.find(
      (product) => product.id === item.id && product.size === size
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        ...item,
        size,
        quantity: 1,
      });
    }

    localStorage.setItem(
      "void-theory-cart",
      JSON.stringify(cart)
    );

    window.dispatchEvent(new Event("cart-updated"));

    removeItem(item.id);
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">

      {/* WISHLIST CONTENT */}

      <section className="mx-auto max-w-[1450px] px-6 py-14 md:px-12 md:py-20 lg:px-16">

        <div className="mb-12">
          <p className="mb-3 text-[11px] font-medium tracking-[0.3em]">
            YOUR COLLECTION
          </p>

          <h1 className="font-serif text-4xl md:text-5xl">
            Your Wishlist.
          </h1>

          <p className="mt-4 text-sm text-[#79564D]">
            Products you've saved for later.
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="border border-[#D9B99A] px-6 py-20 text-center">

            <h2 className="mb-3 font-serif text-2xl">
              Your wishlist is empty.
            </h2>

            <p className="mb-8 text-sm text-[#79564D]">
              Save your favourite pieces and find them here.
            </p>

            <Link
  href="/t-shirts"
  className="inline-block bg-[#4A100E] px-8 py-4 text-xs font-semibold tracking-widest !text-white transition duration-300 hover:bg-[#67231E]"
>
  EXPLORE COLLECTION
</Link>

          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">

            {wishlist.map((item) => (
              <div
                key={item.id}
                className="group min-w-0"
              >

                {/* PRODUCT IMAGE */}

                <Link
                  href={`/product/${item.id}`}
                  className="block overflow-hidden bg-[#EDE2D6]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                {/* PRODUCT DETAILS */}

                <div className="pt-5">

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-base font-medium">
                        {item.name}
                      </h2>

                      <p className="mt-2 text-sm">
                        Rs. {Number(item.price).toLocaleString("en-PK")}
                      </p>
                    </div>
                  </div>

                  {/* SIZE SELECTOR */}

                  <div className="mt-6">
                    <label className="text-[11px] font-medium tracking-[0.2em]">
                      SELECT SIZE
                    </label>

                    <select
                      value={selectedSizes[item.id] || "M"}
                      onChange={(e) =>
                        setSelectedSizes((previous) => ({
                          ...previous,
                          [item.id]: e.target.value,
                        }))
                      }
                      className="mt-3 w-full border border-[#D9B99A] bg-transparent px-4 py-3 text-sm text-[#4A100E] outline-none focus:border-[#4A100E]"
                    >
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                    </select>
                  </div>

                  {/* MOVE TO CART */}

                  <button
                    onClick={() => moveToCart(item)}
                    className="mt-5 w-full bg-[#4A100E] py-4 text-xs tracking-[0.15em] text-white transition duration-300 hover:bg-[#67231E]"
                  >
                    MOVE TO CART
                  </button>

                  {/* REMOVE */}

                  <button
                    onClick={() => removeItem(item.id)}
                    className="mt-3 w-full border border-[#4A100E] py-4 text-xs tracking-[0.15em] transition duration-300 hover:bg-[#4A100E] hover:text-white"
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
