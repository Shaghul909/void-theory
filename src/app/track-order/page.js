"use client";

import { useState } from "react";
import { Search, Loader2 } from "lucide-react";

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
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    const trimmed = orderNumber.trim().toUpperCase();
    if (!trimmed) return;

    setLoading(true);
    setError("");
    setResult(null);

    const res = await fetch(`/api/track-order?order=${encodeURIComponent(trimmed)}`);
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
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <section className="mx-auto max-w-2xl px-6 py-20 md:px-12">

        <p className="mb-3 text-xs tracking-[0.3em] text-[#98766A]">YOUR ORDER</p>
        <h1 className="mb-3 text-5xl" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400 }}>
          Track order.
        </h1>
        <p className="mb-10 text-sm text-[#79564D]">
          Enter your order number to see the current status.
        </p>

        {/* Search form */}
        <form onSubmit={handleSearch} className="flex gap-0">
          <input
            type="text"
            value={orderNumber}
            onChange={(e) => { setOrderNumber(e.target.value); setError(""); }}
            placeholder="VT-12345678"
            className="h-[54px] flex-1 border border-[#D9B99A] border-r-0 bg-transparent px-5 text-sm outline-none focus:border-[#4A100E] transition font-mono tracking-widest"
          />
          <button
            type="submit"
            disabled={loading}
            className="flex h-[54px] items-center gap-2 bg-[#4A100E] px-6 text-xs tracking-widest text-white transition hover:bg-[#67231E] disabled:opacity-50"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
            TRACK
          </button>
        </form>

        {/* Error */}
        {error && (
          <p className="mt-4 text-sm text-red-600">{error}</p>
        )}

        {/* Result */}
        {result && (
          <div className="mt-10">

            {/* Order meta */}
            <div className="mb-8 rounded-xl border border-[#D9B99A] bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-lg font-bold text-[#4A100E]">
                    {result.order_number}
                  </p>
                  <p className="mt-1 text-xs text-[#98766A]">
                    {new Date(result.created_at).toLocaleDateString("en-PK", {
                      day: "numeric", month: "long", year: "numeric",
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">
                    Rs. {result.total.toLocaleString("en-PK")}
                  </p>
                  <p className="mt-1 text-xs text-[#79564D]">Cash on Delivery</p>
                </div>
              </div>

              {/* Status message */}
              <div className="mt-5 border-t border-[#EDE2D6] pt-5">
                <p className="text-xs tracking-widest text-[#98766A]">STATUS</p>
                <p className="mt-2 text-base font-semibold text-[#4A100E]">
                  {result.status}
                </p>
                <p className="mt-1 text-sm text-[#79564D]">
                  {STATUS_LABELS[result.status]}
                </p>
              </div>
            </div>

            {/* Progress bar — only for non-cancelled */}
            {result.status !== "Cancelled" && stepIndex >= 0 && (
              <div className="mb-8">
                <div className="relative flex items-center justify-between">
                  {/* Line */}
                  <div className="absolute left-0 right-0 top-3 h-px bg-[#D9B99A]" />
                  <div
                    className="absolute left-0 top-3 h-px bg-[#4A100E] transition-all duration-500"
                    style={{ width: `${(stepIndex / (STATUS_STEPS.length - 1)) * 100}%` }}
                  />

                  {STATUS_STEPS.map((step, i) => (
                    <div key={step} className="relative flex flex-col items-center gap-2">
                      <div
                        className={`h-6 w-6 rounded-full border-2 transition-colors ${
                          i <= stepIndex
                            ? "border-[#4A100E] bg-[#4A100E]"
                            : "border-[#D9B99A] bg-[#F5EFE7]"
                        }`}
                      />
                      <p className={`text-[9px] tracking-wider ${
                        i <= stepIndex ? "text-[#4A100E] font-semibold" : "text-[#98766A]"
                      }`}>
                        {step.toUpperCase()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Items */}
            {result.order_items?.length > 0 && (
              <div className="rounded-xl border border-[#D9B99A] bg-white p-6">
                <p className="mb-4 text-xs tracking-[0.3em] text-[#98766A]">ITEMS</p>
                <div className="space-y-3">
                  {result.order_items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span>
                        {item.product_name}
                        <span className="ml-2 text-xs text-[#98766A]">
                          Size {item.size} · Qty {item.quantity}
                        </span>
                      </span>
                      <span className="font-medium">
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
