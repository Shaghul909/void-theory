"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const SHIPPING_CHARGE = 300;

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const [customer, setCustomer] = useState({
    name: "", email: "", phone: "", address: "", city: "", postalCode: "",
  });

  const inputRefs = {
    name: useRef(null), phone: useRef(null),
    address: useRef(null), city: useRef(null),
  };

  useEffect(() => {
    try {
      const cart = JSON.parse(localStorage.getItem("void-theory-cart") || "[]");
      setItems(Array.isArray(cart) ? cart : []);
    } catch { setItems([]); }
  }, []);

  function updateCustomer(e) {
    const { name, value } = e.target;
    setCustomer((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
    setServerError("");
  }

  const subtotal = items.reduce((s, i) => s + Number(i.price) * Number(i.quantity), 0);
  const total = items.length > 0 ? subtotal + SHIPPING_CHARGE : 0;

  function validate() {
    const e = {};
    if (!customer.name.trim()) e.name = "Full name is required.";
    if (customer.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) e.email = "Enter a valid email.";
    const phone = customer.phone.replace(/[\s-]/g, "");
    if (!phone) e.phone = "Phone number is required.";
    else if (!/^(03\d{9}|\+?923\d{9}|00923\d{9})$/.test(phone)) e.phone = "Enter a valid Pakistani mobile number.";
    if (!customer.address.trim()) e.address = "Delivery address is required.";
    if (!customer.city.trim()) e.city = "City is required.";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    if (items.length === 0) { setServerError("Your cart is empty."); return; }

    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      const first = Object.keys(newErrors)[0];
      setTimeout(() => { inputRefs[first]?.current?.scrollIntoView({ behavior: "smooth", block: "center" }); inputRefs[first]?.current?.focus(); }, 100);
      return;
    }

    setSubmitting(true);
    try {
      const phone = customer.phone.replace(/[\s-]/g, "");
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer: { ...customer, phone }, items }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setServerError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }
      localStorage.setItem("void-theory-last-order", JSON.stringify(data.order));
      localStorage.removeItem("void-theory-cart");
      window.dispatchEvent(new Event("cart-updated"));
      router.push("/order-confirmation");
    } catch {
      setServerError("Network error. Please check your connection.");
      setSubmitting(false);
    }
  }

  // Sharp, clean input styling — text-[16px] prevents iOS viewport zoom on focus
  const inputBase = "w-full h-[52px] border bg-white px-4 text-[16px] text-[#241816] outline-none transition-colors placeholder:text-[#A68B7F]";
  const inputNormal = `${inputBase} border-[#C4B5A5] focus:border-[#4A100E]`;
  const inputError = `${inputBase} border-red-400 focus:border-red-500`;

  function Field({ id, name, type = "text", label, sublabel, placeholder, autoComplete, refProp }) {
    return (
      <div>
        <label htmlFor={id} className="mb-2 block text-xs font-medium tracking-[0.12em] text-[#4A100E]">
          {label}
          {sublabel && <span className="ml-1 font-normal text-[#98766A]">{sublabel}</span>}
        </label>
        <input
          id={id}
          ref={refProp}
          type={type}
          name={name}
          value={customer[name]}
          onChange={updateCustomer}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={errors[name] ? inputError : inputNormal}
        />
        {errors[name] && <p className="mt-1.5 text-xs text-red-600">{errors[name]}</p>}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-[1240px] px-6 py-10 md:px-10">

        {/* Back link */}
        <Link href="/your-cart" className="inline-flex items-center gap-2 text-xs font-medium tracking-widest text-[#4A100E] transition-opacity hover:opacity-60">
          ← BACK TO CART
        </Link>

        <h1 className="mb-10 mt-6 text-3xl font-semibold tracking-tight md:text-[36px]">Checkout</h1>

        {/* Server error */}
        {serverError && (
          <div role="alert" className="mb-8 border-l-4 border-red-500 bg-red-50 px-5 py-4 text-sm text-red-700">
            {serverError}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_420px]">

          {/* ── FORM ── */}
          <form onSubmit={handleSubmit} noValidate className="space-y-8">

            {/* Contact */}
            <div>
              <h2 className="mb-5 text-[13px] font-semibold tracking-[0.18em] text-[#4A100E]">CONTACT INFORMATION</h2>
              <div className="space-y-4">
                <Field id="name" name="name" label="Full name" placeholder="Enter your full name" autoComplete="name" refProp={inputRefs.name} />
                <Field id="email" name="email" type="email" label="Email address" sublabel="(Optional)" placeholder="Enter your email" autoComplete="email" />
                <Field id="phone" name="phone" type="tel" label="Phone number" placeholder="03XX XXXXXXX" autoComplete="tel" refProp={inputRefs.phone} />
              </div>
            </div>

            {/* Address */}
            <div>
              <h2 className="mb-5 text-[13px] font-semibold tracking-[0.18em] text-[#4A100E]">DELIVERY ADDRESS</h2>
              <div className="space-y-4">
                <Field id="address" name="address" label="Address" placeholder="House number, street and area" autoComplete="street-address" refProp={inputRefs.address} />
                <Field id="city" name="city" label="City" placeholder="Enter your city" autoComplete="address-level2" refProp={inputRefs.city} />
                <Field id="postalCode" name="postalCode" label="Postal code" sublabel="(Optional)" placeholder="Postal code" autoComplete="postal-code" />
                <div>
                  <label className="mb-2 block text-xs font-medium tracking-[0.12em] text-[#4A100E]">Country</label>
                  <input type="text" value="Pakistan" readOnly className={`${inputBase} border-[#C4B5A5] text-[#98766A] cursor-not-allowed`} />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div>
              <h2 className="mb-4 text-[13px] font-semibold tracking-[0.18em] text-[#4A100E]">SHIPPING</h2>
              <div className="flex items-center justify-between border border-[#4A100E] bg-[#EEE4D9] px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full border-2 border-[#4A100E] bg-[#4A100E]" />
                  <div>
                    <p className="text-sm font-medium">Standard Delivery</p>
                    <p className="text-xs text-[#79564D]">Flat rate · Delivery in 3–5 business days</p>
                  </div>
                </div>
                <p className="text-sm font-semibold">Rs. 300</p>
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="mb-4 text-[13px] font-semibold tracking-[0.18em] text-[#4A100E]">PAYMENT</h2>
              <div className="flex items-center gap-3 border border-[#4A100E] bg-[#EEE4D9] px-5 py-4">
                <div className="h-4 w-4 rounded-full border-2 border-[#4A100E] bg-[#4A100E]" />
                <div>
                  <p className="text-sm font-medium">Cash on Delivery</p>
                  <p className="text-xs text-[#79564D]">Pay when your order arrives at your door.</p>
                </div>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={items.length === 0 || submitting}
              className="flex w-full items-center justify-center gap-2 bg-[#4A100E] py-5 text-[11px] font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#641B17] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? (
                <><Loader2 size={16} className="animate-spin" /> PLACING ORDER</>
              ) : (
                <>
                  <span>PLACE ORDER</span>
                  <span style={{ opacity: 0.75 }}>·</span>
                  <span>RS. {total.toLocaleString("en-PK")}</span>
                </>
              )}
            </button>

          </form>

          {/* ── ORDER SUMMARY ── */}
          <aside className="bg-[#EEE4D9] p-6 lg:sticky lg:top-24">
            <h2 className="mb-6 text-[13px] font-semibold tracking-[0.18em] text-[#4A100E]">ORDER SUMMARY</h2>

            {items.length === 0 ? (
              <p className="text-sm text-[#79564D]">Your cart is empty.</p>
            ) : (
              <div className="space-y-5">
                {items.map((item, i) => (
                  <div key={`${item.id}-${item.size}-${i}`} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="h-24 w-20 border border-[#D9B99A] object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-tight">{item.name}</p>
                      <p className="mt-1 text-xs text-[#79564D]">Size: {item.size} · Qty: {item.quantity}</p>
                      <p className="mt-1 text-sm font-semibold">Rs. {(Number(item.price) * Number(item.quantity)).toLocaleString("en-PK")}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="my-6 border-t border-[#D9B99A]" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#79564D]">Subtotal</span>
                <span className="font-medium">Rs. {subtotal.toLocaleString("en-PK")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#79564D]">Shipping</span>
                <span className="font-medium">Rs. {items.length > 0 ? SHIPPING_CHARGE : 0}</span>
              </div>
            </div>

            <div className="my-5 border-t border-[#D9B99A]" />

            <div className="flex justify-between text-[15px] font-bold">
              <span>Total</span>
              <span>Rs. {total.toLocaleString("en-PK")}</span>
            </div>

            <p className="mt-5 text-[11px] text-[#79564D]">Payment collected on delivery.</p>
          </aside>

        </div>
      </div>
    </main>
  );
}
