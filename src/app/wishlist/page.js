"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function WishlistPage() {
  const [wishlist, setWishlist]         = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("void-theory-wishlist") || "[]");
      setWishlist(saved);
      const sizes = {};
      saved.forEach((item) => { sizes[item.id] = "M"; });
      setSelectedSizes(sizes);
    } catch {
      setWishlist([]);
    }
  }, []);

  function removeItem(id) {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("void-theory-wishlist", JSON.stringify(updated));
  }

  function moveToCart(item) {
    const size = selectedSizes[item.id] || "M";
    const cart = JSON.parse(localStorage.getItem("void-theory-cart") || "[]");
    const existing = cart.find((p) => p.id === item.id && p.size === size);
    if (existing) { existing.quantity += 1; } else { cart.push({ ...item, size, quantity: 1 }); }
    localStorage.setItem("void-theory-cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cart-updated"));
    removeItem(item.id);
  }

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--burgundy-dark)" }}>
      <section style={{ maxWidth: "1450px", margin: "0 auto", padding: "64px 6%" }}>

        <div style={{ marginBottom: "48px" }}>
          <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "12px" }}>YOUR COLLECTION</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 400, lineHeight: 1.05, margin: "0 0 12px" }}>
            Your Wishlist.
          </h1>
          <p style={{ fontSize: "14px", color: "#79564D" }}>Products you've saved for later.</p>
        </div>

        {wishlist.length === 0 ? (
          <div style={{ border: "1px solid var(--beige-light)", padding: "80px 20px", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 400, marginBottom: "12px" }}>
              Your wishlist is empty.
            </h2>
            <p style={{ fontSize: "13px", color: "#79564D", marginBottom: "32px" }}>
              Save your favourite pieces and find them here.
            </p>
            <Link href="/t-shirts" style={{
              display: "inline-block", padding: "14px 36px",
              background: "var(--burgundy-dark)", color: "var(--cream)",
              fontSize: "10px", letterSpacing: "0.18em", fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
            }}>
              EXPLORE COLLECTION
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "40px 24px" }}>
            {wishlist.map((item) => (
              <div key={item.id}>
                <Link href={`/product/${item.id}`} style={{ display: "block", overflow: "hidden", background: "var(--beige-light)", aspectRatio: "3/4" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease", display: "block" }}
                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                  />
                </Link>

                <div style={{ paddingTop: "16px" }}>
                  <h2 style={{ fontSize: "14px", fontWeight: 500, marginBottom: "4px" }}>{item.name}</h2>
                  <p style={{ fontSize: "13px", color: "#79564D", marginBottom: "20px" }}>
                    Rs. {Number(item.price).toLocaleString("en-PK")}
                  </p>

                  <label style={{ fontSize: "9px", letterSpacing: "0.22em", color: "#98766A", display: "block", marginBottom: "8px" }}>
                    SELECT SIZE
                  </label>
                  <select
                    value={selectedSizes[item.id] || "M"}
                    onChange={(e) => setSelectedSizes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    style={{
                      width: "100%", height: "44px", border: "1px solid var(--beige)",
                      background: "white", padding: "0 14px", fontSize: "13px",
                      color: "var(--burgundy-dark)", outline: "none", marginBottom: "12px",
                      fontFamily: "'Space Grotesk', sans-serif",
                    }}
                  >
                    {["S","M","L","XL"].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>

                  <button
                    onClick={() => moveToCart(item)}
                    style={{
                      width: "100%", padding: "13px", background: "var(--burgundy-dark)",
                      color: "var(--cream)", border: "none", fontSize: "10px",
                      letterSpacing: "0.18em", fontWeight: 600, cursor: "pointer",
                      marginBottom: "8px", fontFamily: "'Space Grotesk', sans-serif",
                      transition: "opacity 0.2s",
                    }}
                  >
                    MOVE TO CART
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      width: "100%", padding: "13px", background: "transparent",
                      color: "var(--burgundy-dark)", border: "1px solid var(--beige)",
                      fontSize: "10px", letterSpacing: "0.18em", fontWeight: 600,
                      cursor: "pointer", fontFamily: "'Space Grotesk', sans-serif",
                      transition: "all 0.2s",
                    }}
                  >
                    REMOVE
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
