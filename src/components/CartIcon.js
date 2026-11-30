
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function CartIcon() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function updateCartCount() {
      try {
        const savedCart = JSON.parse(
          localStorage.getItem("void-theory-cart") || "[]"
        );

        const total = savedCart.reduce(
          (sum, item) => sum + Number(item.quantity || 0),
          0
        );

        setCartCount(total);
      } catch {
        setCartCount(0);
      }
    }

    updateCartCount();

    window.addEventListener("cart-updated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cart-updated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <Link
      href="/your-cart"
      aria-label={`Shopping cart, ${cartCount} items`}
      className="relative inline-flex items-center transition-opacity hover:opacity-60"
    >
      <ShoppingCart size={20} strokeWidth={1.5} />

      {cartCount > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4A100E] px-1 text-[9px] font-medium text-white">
          {cartCount > 99 ? "99+" : cartCount}
        </span>
      )}
    </Link>
  );
}
