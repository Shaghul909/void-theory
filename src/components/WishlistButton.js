"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

export default function WishlistButton({ product }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const wishlist = JSON.parse(localStorage.getItem("void-theory-wishlist") || "[]");
      setSaved(wishlist.some((item) => item.id === product.slug));
    } catch {}
  }, [product.slug]);

  function toggle(e) {
    e.preventDefault();
    e.stopPropagation();

    try {
      const wishlist = JSON.parse(localStorage.getItem("void-theory-wishlist") || "[]");

      if (saved) {
        const updated = wishlist.filter((item) => item.id !== product.slug);
        localStorage.setItem("void-theory-wishlist", JSON.stringify(updated));
        setSaved(false);
      } else {
        wishlist.push({
          id: product.slug,
          name: product.name,
          price: product.price,
          image: product.images[0],
        });
        localStorage.setItem("void-theory-wishlist", JSON.stringify(wishlist));
        setSaved(true);
      }
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      style={{
        position: "absolute",
        top: "12px",
        right: "12px",
        width: "36px",
        height: "36px",
        borderRadius: "50%",
        background: "rgba(251,248,243,0.9)",
        backdropFilter: "blur(4px)",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 0.2s, opacity 0.2s",
        zIndex: 3,
        opacity: 0,
      }}
      className="wishlist-btn"
    >
      <Heart
        size={16}
        strokeWidth={1.5}
        fill={saved ? "#5C1A1A" : "none"}
        color="#5C1A1A"
      />
    </button>
  );
}
