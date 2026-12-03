"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function CartPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("void-theory-cart") || "[]");
    setItems(saved);
  }, []);

  function updateCart(updatedItems) {
    setItems(updatedItems);
    localStorage.setItem("void-theory-cart", JSON.stringify(updatedItems));
    window.dispatchEvent(new Event("cart-updated"));
  }

  function changeQuantity(index, amount) {
    const updated = [...items];
    updated[index].quantity = Math.max(1, updated[index].quantity + amount);
    updateCart(updated);
  }

  function removeItem(index) {
    updateCart(items.filter((_, i) => i !== index));
  }

  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);

  const qtyBtn = {
    width: "32px", height: "32px", border: "1px solid var(--beige)",
    background: "white", fontSize: "16px", cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    color: "var(--burgundy-dark)", transition: "all 0.15s",
    fontFamily: "'Space Grotesk', sans-serif",
  };

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--burgundy-dark)" }}>
      <section style={{ maxWidth: "1450px", margin: "0 auto", padding: "64px 6%" }}>

        <p style={{ fontSize: "9px", letterSpacing: "0.26em", color: "#98766A", marginBottom: "12px" }}>
          VOID THEORY / YOUR CART
        </p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 400, lineHeight: 1.05, marginBottom: "48px" }}>
          Shopping cart.
        </h1>

        {items.length === 0 ? (
          <div style={{ borderTop: "1px solid var(--beige-light)", padding: "80px 20px", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 400, marginBottom: "16px" }}>
              Your cart is empty.
            </h2>
            <Link href="/t-shirts" style={{
              display: "inline-block", padding: "14px 36px",
              background: "var(--burgundy-dark)", color: "var(--cream)",
              fontSize: "10px", letterSpacing: "0.18em", fontWeight: 600,
              fontFamily: "'Space Grotesk', sans-serif",
            }}>
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "48px", alignItems: "start" }} className="cart-grid">

            {/* Items */}
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", paddingBottom: "12px", borderBottom: "1px solid var(--beige-light)", fontSize: "9px", letterSpacing: "0.22em", color: "#98766A" }}>
                <span>PRODUCT</span>
                <span>TOTAL</span>
              </div>

              {items.map((item, index) => (
                <div key={`${item.id}-${item.size}-${index}`} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", padding: "24px 0", borderBottom: "1px solid var(--beige-light)" }}>
                  <div style={{ display: "flex", gap: "20px" }}>
                    <img src={item.image} alt={item.name} style={{ width: "96px", height: "120px", objectFit: "cover", flexShrink: 0 }} />

                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "4px 0" }}>
                      <div>
                        <h2 style={{ fontSize: "14px", fontWeight: 500, marginBottom: "6px" }}>{item.name}</h2>
                        <p style={{ fontSize: "12px", color: "#80645A" }}>Size: {item.size}</p>
                      </div>

                      {/* Qty controls */}
                      <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
                        <button onClick={() => changeQuantity(index, -1)} aria-label="Decrease" style={qtyBtn}>−</button>
                        <span style={{ width: "40px", textAlign: "center", fontSize: "13px", fontWeight: 600, border: "1px solid var(--beige)", borderLeft: "none", borderRight: "none", height: "32px", display: "flex", alignItems: "center", justifyContent: "center", background: "white" }}>
                          {item.quantity}
                        </span>
                        <button onClick={() => changeQuantity(index, 1)} aria-label="Increase" style={qtyBtn}>+</button>
                      </div>

                      <button
                        onClick={() => removeItem(index)}
                        style={{ background: "none", border: "none", cursor: "pointer", fontSize: "11px", letterSpacing: "0.12em", color: "#98766A", textDecoration: "underline", textUnderlineOffset: "3px", textAlign: "left", padding: 0, fontFamily: "'Space Grotesk', sans-serif" }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <p style={{ fontSize: "14px", fontWeight: 600, whiteSpace: "nowrap" }}>
                    Rs. {(Number(item.price) * Number(item.quantity)).toLocaleString("en-PK")}
                  </p>
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside style={{ background: "var(--warm-cream)", border: "1px solid var(--beige-light)", padding: "28px" }}>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 400, marginBottom: "24px" }}>
                Order summary
              </h2>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "12px" }}>
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString("en-PK")}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#79564D", marginBottom: "20px" }}>
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>

              <div style={{ borderTop: "1px solid var(--beige)", paddingTop: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "15px", marginBottom: "24px" }}>
                  <span>Total</span>
                  <span>Rs. {subtotal.toLocaleString("en-PK")}</span>
                </div>

                <Link href="/checkout" style={{
                  display: "block", textAlign: "center", padding: "16px",
                  background: "var(--burgundy-dark)", color: "var(--cream)",
                  fontSize: "10px", letterSpacing: "0.18em", fontWeight: 600,
                  marginBottom: "12px", fontFamily: "'Space Grotesk', sans-serif",
                }}>
                  CONTINUE TO CHECKOUT
                </Link>

                <Link href="/t-shirts" style={{ display: "block", textAlign: "center", fontSize: "11px", color: "#79564D", textDecoration: "underline", textUnderlineOffset: "3px" }}>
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
