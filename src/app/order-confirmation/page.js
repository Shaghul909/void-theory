"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("void-theory-last-order");
      if (saved) setOrder(JSON.parse(saved));
    } catch { setOrder(null); }
    // Trigger entrance animation
    setTimeout(() => setMounted(true), 50);
  }, []);

  if (!order) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F5EFE7] px-6 text-center text-[#4A100E]">
        <p className="mb-4 text-sm text-[#98766A]">No recent order found.</p>
        <Link href="/t-shirts" className="bg-[#4A100E] px-8 py-4 text-xs font-semibold tracking-widest transition hover:bg-[#641B17]" style={{ color: "#FBF8F3" }}>
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] px-6 py-16 text-[#4A100E] md:px-10">
      <div className="mx-auto max-w-[680px]">

        {/* Success header */}
        <div
          className="mb-12 text-center"
          style={{ opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(16px)", transition: "opacity 0.5s ease, transform 0.5s ease" }}
        >
          {/* Animated checkmark */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border-2 border-[#4A100E]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4A100E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              style={{ strokeDasharray: 40, strokeDashoffset: mounted ? 0 : 40, transition: "stroke-dashoffset 0.6s ease 0.3s" }}>
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>

          <p className="mb-2 text-xs font-medium tracking-[0.3em] text-[#98766A]">VOID THEORY</p>
          <h1 className="mb-3 text-4xl font-semibold tracking-tight">Thank you.</h1>
          <p className="text-sm text-[#79564D]">Your order has been received.</p>

          <div className="mt-6 inline-block border border-[#D9B99A] bg-[#EDE2D6] px-6 py-3">
            <p className="text-xs tracking-[0.15em] text-[#98766A]">ORDER NUMBER</p>
            <p className="mt-1 font-mono text-xl font-bold tracking-widest text-[#4A100E]">{order.orderNumber}</p>
          </div>
        </div>

        {/* Order items */}
        <div className="mb-4 border border-[#D9B99A] bg-white">
          <div className="border-b border-[#EDE2D6] px-6 py-4">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-[#4A100E]">ORDER SUMMARY</h2>
          </div>

          <div className="divide-y divide-[#EDE2D6]">
            {order.items?.map((item, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-5">
                <img src={item.image} alt={item.name} className="h-20 w-16 object-cover border border-[#EDE2D6] flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="mt-1 text-xs text-[#79564D]">Size: {item.size} · Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-semibold flex-shrink-0">
                  Rs. {(Number(item.price) * Number(item.quantity)).toLocaleString("en-PK")}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#EDE2D6] px-6 py-4 space-y-3">
            <div className="flex justify-between text-sm text-[#79564D]">
              <span>Subtotal</span>
              <span>Rs. {order.subtotal?.toLocaleString("en-PK")}</span>
            </div>
            <div className="flex justify-between text-sm text-[#79564D]">
              <span>Shipping</span>
              <span>Rs. {order.shipping?.toLocaleString("en-PK")}</span>
            </div>
            <div className="flex justify-between text-base font-bold border-t border-[#EDE2D6] pt-4">
              <span>Total</span>
              <span>Rs. {order.total?.toLocaleString("en-PK")}</span>
            </div>
          </div>
        </div>

        {/* Delivery details */}
        <div className="mb-4 border border-[#D9B99A] bg-white">
          <div className="border-b border-[#EDE2D6] px-6 py-4">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-[#4A100E]">DELIVERY DETAILS</h2>
          </div>
          <div className="grid grid-cols-2 gap-6 px-6 py-5 text-sm">
            {[
              ["Name", order.customer?.name],
              ["Phone", order.customer?.phone],
              order.customer?.email ? ["Email", order.customer.email] : null,
              ["City", order.customer?.city],
            ].filter(Boolean).map(([label, value]) => (
              <div key={label}>
                <p className="text-[10px] font-semibold tracking-[0.15em] text-[#98766A]">{label.toUpperCase()}</p>
                <p className="mt-1 text-[#241816]">{value}</p>
              </div>
            ))}
            <div className="col-span-2">
              <p className="text-[10px] font-semibold tracking-[0.15em] text-[#98766A]">ADDRESS</p>
              <p className="mt-1 text-[#241816]">{order.customer?.address}, {order.customer?.city}, Pakistan{order.customer?.postalCode ? ` ${order.customer.postalCode}` : ""}</p>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="mb-10 border border-[#D9B99A] bg-white px-6 py-5">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-[#98766A]">PAYMENT METHOD</p>
          <p className="mt-1 text-sm font-medium">Cash on Delivery</p>
          <p className="mt-1 text-xs text-[#79564D]">Payment will be collected when your order arrives.</p>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 text-center">
          <Link
            href="/t-shirts"
            className="w-full bg-[#4A100E] py-4 text-center text-[12px] font-semibold tracking-[0.2em] transition hover:bg-[#641B17]"
            style={{ color: "#FBF8F3", display: "block" }}
          >
            CONTINUE SHOPPING
          </Link>
          <Link href="/track-order" className="text-xs tracking-widest text-[#79564D] underline underline-offset-4 transition hover:text-[#4A100E]">
            Track your order
          </Link>
        </div>

      </div>
    </main>
  );
}
