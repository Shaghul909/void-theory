
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CartPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("void-theory-cart") || "[]"
    );
    setItems(saved);
  }, []);

  function updateCart(updatedItems) {
    setItems(updatedItems);
    localStorage.setItem(
      "void-theory-cart",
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
    updateCart(updated);
  }

  function removeItem(index) {
    updateCart(items.filter((_, i) => i !== index));
  }

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <section className="mx-auto max-w-[1450px] px-6 py-16 md:px-12 lg:px-16">

        <p className="mb-4 text-xs tracking-[0.25em]">
          VOID THEORY / YOUR CART
        </p>

        <h1 className="mb-12 font-serif text-5xl">
          Shopping cart.
        </h1>

        {items.length === 0 ? (
          <div className="border-t border-[#DCCFC2] py-16 text-center">
            <h2 className="mb-4 font-serif text-2xl">
              Your cart is currently empty.
            </h2>

            <Link
              href="/t-shirts"
              className="inline-flex items-center justify-center bg-[#4A100E] px-8 py-4 text-xs font-medium tracking-widest transition-colors duration-300 hover:bg-[#70251F]"
              style={{ color: "#FFFFFF" }}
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
                        <button
                          onClick={() => changeQuantity(index, -1)}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => changeQuantity(index, 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(index)}
                        className="mt-3 inline-flex w-fit items-center text-[11px] font-medium tracking-wider text-[#4A100E] transition-colors duration-300 hover:text-[#A33A32] hover:underline underline-offset-4"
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
              <h2 className="mb-7 font-serif text-xl">
                Order summary
              </h2>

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
                  <strong>
                    Rs. {subtotal.toLocaleString("en-PK")}
                  </strong>
                </div>

                <Link
                  href="/checkout"
                  className="block bg-[#4A100E] py-5 text-center text-xs tracking-widest transition-colors duration-300 hover:bg-[#70251F]"
                  style={{ color: "#FFFFFF" }}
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
