"use client";

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

export const metadata = { robots: "noindex" };

const STATUS_STEPS = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered"];

const STATUS_LABELS = {
  Pending:    "Order received. We will confirm it shortly.",
  Confirmed:  "Order confirmed. Being prepared for dispatch.",
  Processing: "Being packed and prepared for the courier.",
  Shipped:    "On its way to you. Expect delivery soon.",
  Delivered:  "Delivered to your address.",
  Cancelled:  "This order was cancelled.",
};

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [loading, setLoading]         = useState(false);
  const [result, setResult]           = useState(null);
  const [error, setError]             = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    const trimmed = orderNumber.trim().toUpperCase();
    if (!trimmed) return;

    setLoading(true);
    setError("");
    setResult(null);

    const res  = await fetch(`/api/track-order?order=${encodeURIComponent(trimmed)}`);
    const data = await res.json();

    setLoading(false);

    if (!res.ok || !data.order) {
      setError("Order not found. Please check the order number and try again.");
      return;
    }

    setResult(data.order);
  }

  const stepIndex = result ? STATUS_STEPS.indexOf(result.status) : -1;

  return (
    <main style={{ minHeight: "100vh", background: "var(--cream)", color: "var(--burgundy-dark)" }}>
      <section style={{ maxWidth: "680px", margin: "0 auto", padding: "80px 6%" }}>

        <p style={{ fontSize: "9px", letterSpacing: "0.3em", color: "#98766A", marginBottom: "12px" }}>YOUR ORDER</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 400, lineHeight: 1.05, marginBottom: "12px" }}>
          Track order.
        </h1>
        <p style={{ fontSize: "14px", color: "#79564D", lineHeight: 1.8, marginBottom: "40px" }}>
          Enter your order number to see the current status.
        </p>

        {/* Search form */}
        <form onSubmit={handleSearch} style={{ display: "flex", marginBottom: "16px" }}>
          <input
            type="text"
            value={orderNumber}
            onChange={(e) => { setOrderNumber(e.target.value); setError(""); }}
            placeholder="VT-12345678"
            style={{
              flex: 1, height: "52px", border: "1px solid var(--beige)",
              borderRight: "none", background: "white", padding: "0 20px",
              fontSize: "14px", fontFamily: "monospace", letterSpacing: "0.1em",
              color: "var(--burgundy-dark)", outline: "none",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              height: "52px", padding: "0 24px", background: "var(--burgundy-dark)",
              color: "var(--cream)", border: "none", fontSize: "10px",
              letterSpacing: "0.18em", fontWeight: 600, cursor: "pointer",
              display: "flex", alignItems: "center", gap: "8px",
              fontFamily: "'Space Grotesk', sans-serif", opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Search size={15} />}
            TRACK
          </button>
        </form>

        {error && (
          <p style={{ fontSize: "13px", color: "#b91c1c", marginBottom: "24px" }} role="alert">{error}</p>
        )}

        {/* Result */}
        {result && (
          <div style={{ marginTop: "40px" }}>

            {/* Order summary card */}
            <div style={{ border: "1px solid var(--beige-light)", background: "white", padding: "24px", marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px" }}>
                <div>
                  <p style={{ fontFamily: "monospace", fontSize: "16px", fontWeight: 700, margin: "0 0 4px" }}>
                    {result.order_number}
                  </p>
                  <p style={{ fontSize: "12px", color: "#98766A", margin: 0 }}>
                    {new Date(result.created_at).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: "14px", fontWeight: 600, margin: "0 0 4px" }}>
                    Rs. {result.total.toLocaleString("en-PK")}
                  </p>
                  <p style={{ fontSize: "11px", color: "#79564D", margin: 0 }}>Cash on Delivery</p>
                </div>
              </div>

              <div style={{ marginTop: "20px", paddingTop: "20px", borderTop: "1px solid var(--beige-light)" }}>
                <p style={{ fontSize: "9px", letterSpacing: "0.22em", color: "#98766A", marginBottom: "8px" }}>STATUS</p>
                <p style={{ fontSize: "16px", fontWeight: 600, margin: "0 0 6px" }}>{result.status}</p>
                <p style={{ fontSize: "13px", color: "#79564D", margin: 0 }}>{STATUS_LABELS[result.status]}</p>
              </div>
            </div>

            {/* Progress bar */}
            {result.status !== "Cancelled" && stepIndex >= 0 && (
              <div style={{ marginBottom: "24px" }}>
                <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ position: "absolute", left: 0, right: 0, top: "12px", height: "1px", background: "var(--beige)" }} />
                  <div style={{
                    position: "absolute", left: 0, top: "12px", height: "1px",
                    background: "var(--burgundy-dark)", transition: "width 0.5s ease",
                    width: `${(stepIndex / (STATUS_STEPS.length - 1)) * 100}%`,
                  }} />
                  {STATUS_STEPS.map((step, i) => (
                    <div key={step} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", position: "relative" }}>
                      <div style={{
                        width: "24px", height: "24px", borderRadius: "50%",
                        border: `2px solid ${i <= stepIndex ? "var(--burgundy-dark)" : "var(--beige)"}`,
                        background: i <= stepIndex ? "var(--burgundy-dark)" : "var(--cream)",
                        transition: "all 0.3s",
                      }} />
                      <p style={{
                        fontSize: "8px", letterSpacing: "0.1em",
                        color: i <= stepIndex ? "var(--burgundy-dark)" : "#98766A",
                        fontWeight: i <= stepIndex ? 600 : 400,
                        whiteSpace: "nowrap",
                      }}>
                        {step.toUpperCase()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Items */}
            {result.order_items?.length > 0 && (
              <div style={{ border: "1px solid var(--beige-light)", background: "white", padding: "24px" }}>
                <p style={{ fontSize: "9px", letterSpacing: "0.26em", color: "#98766A", marginBottom: "16px" }}>ITEMS</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {result.order_items.map((item, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px" }}>
                      <span>
                        {item.product_name}
                        <span style={{ marginLeft: "8px", fontSize: "11px", color: "#98766A" }}>
                          Size {item.size} · Qty {item.quantity}
                        </span>
                      </span>
                      <span style={{ fontWeight: 600 }}>
                        Rs. {(item.unit_price * item.quantity).toLocaleString("en-PK")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

      </section>
    </main>
  );
}
