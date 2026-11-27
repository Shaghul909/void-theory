
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BagPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("void-theory-bag") || "[]"
    );
    setItems(saved);
  }, []);

  function updateBag(updatedItems) {
    setItems(updatedItems);
    localStorage.setItem(
      "void-theory-bag",
      JSON.stringify(updatedItems)
    );
    window.dispatchEvent(new Event("cart-updated"));
  }

  function changeQuantity(index, amount) {
    const updated = [...items];
    updated[index].quantity = Math.max(
      1,
      updated[index].quantity + amount
    );
    updateBag(updated);
  }

  function removeItem(index) {
    updateBag(items.filter((_, i) => i !== index));
  }

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <section className="mx-auto max-w-6xl px-6 py-16">

        <p className="mb-4 text-xs tracking-[0.25em]">
          VOID THEORY / YOUR BAG
        </p>

        <h1 className="mb-12 text-5xl">
          Shopping bag.
        </h1>

        {items.length === 0 ? (
          <div className="border-t border-[#DCCFC2] py-16 text-center">
            <h2 className="mb-4 text-2xl">
              Your bag is currently empty.
            </h2>

            <Link
              href="/t-shirts"
              className="inline-block bg-[#4A100E] px-8 py-4 text-xs tracking-widest text-white"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-[1fr_350px]">

            <section>
              <div className="mb-5 grid grid-cols-[1fr_auto] border-b border-[#DCCFC2] pb-4 text-xs tracking-widest">
                <span>PRODUCT</span>
                <span>PRICE</span>
              </div>

              {items.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}-${index}`}
                  className="grid grid-cols-[1fr_auto] gap-4 border-b border-[#DCCFC2] py-7"
                >
                  <div className="flex gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-36 w-28 object-cover"
                    />

                    <div className="flex flex-col justify-between py-1">
                      <div>
                        <h2 className="text-sm font-medium">
                          {item.name}
                        </h2>

                        <p className="mt-2 text-xs text-[#80645A]">
                          Size: {item.size}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <button onClick={() => changeQuantity(index, -1)}>
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button onClick={() => changeQuantity(index, 1)}>
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(index)}
                        className="w-fit text-xs underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <p className="text-sm">
                    Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                  </p>
                </div>
              ))}
            </section>

            <aside className="h-fit bg-[#EEE4D9] p-7">
              <h2 className="mb-7 text-xl">Order summary</h2>

              <div className="mb-4 flex justify-between text-sm">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString("en-PK")}</span>
              </div>

              <div className="mb-6 flex justify-between text-sm">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="border-t border-[#D5C5B7] pt-5">
                <div className="mb-7 flex justify-between">
                  <strong>Total</strong>
                  <strong>Rs. {subtotal.toLocaleString("en-PK")}</strong>
                </div>

                <Link
                  href="/checkout"
                  className="block bg-[#4A100E] py-5 text-center text-xs tracking-widest text-white"
                >
                  CONTINUE TO CHECKOUT
                </Link>

                <Link
                  href="/t-shirts"
                  className="mt-5 block text-center text-xs underline"
                >
                  Continue shopping
                </Link>
              </div>
            </aside>

          </div>
        )}
      </section>
    </main>
  );
}
