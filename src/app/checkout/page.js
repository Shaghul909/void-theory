
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SHIPPING_CHARGE = 300;

export default function CheckoutPage() {
  const router = useRouter();

  const [items, setItems] = useState([]);
  const [errors, setErrors] = useState({});

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  // References for automatic scrolling to invalid fields
  const inputRefs = {
    name: useRef(null),
    phone: useRef(null),
    address: useRef(null),
    city: useRef(null),
  };

  // LOAD CART
  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem("void-theory-cart") || "[]"
      );

      setItems(Array.isArray(savedCart) ? savedCart : []);
    } catch (error) {
      console.error("Error loading cart:", error);
      setItems([]);
    }
  }, []);

  function updateCustomer(e) {
    const { name, value } = e.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  }

  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  const total = items.length > 0
    ? subtotal + SHIPPING_CHARGE
    : 0;

  function handleSubmit(e) {
    e.preventDefault();

    if (items.length === 0) {
      alert("Your shopping cart is empty.");
      return;
    }

    const newErrors = {};

    if (!customer.name.trim()) {
      newErrors.name = "Please enter your full name.";
    }

    // Email is optional — only validate format if something was entered
    if (customer.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    // PAKISTANI MOBILE NUMBER VALIDATION
    const phone = customer.phone.replace(/[\s-]/g, "");

    if (!phone) {
      newErrors.phone = "Please enter your phone number.";
    } else if (
      !/^(03\d{9}|\+?923\d{9}|00923\d{9})$/.test(phone)
    ) {
      newErrors.phone =
        "Please enter a valid Pakistani mobile number (03XX XXXXXXX).";
    }

    if (!customer.address.trim()) {
      newErrors.address = "Please enter your delivery address.";
    }

    if (!customer.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    setErrors(newErrors);

    // AUTOMATICALLY SCROLL TO FIRST INVALID FIELD
    if (Object.keys(newErrors).length > 0) {
      const firstErrorField = Object.keys(newErrors)[0];

      setTimeout(() => {
        const field = inputRefs[firstErrorField]?.current;

        if (field) {
          field.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });

          field.focus();
        }
      }, 100);

      return;
    }

    const orderId = "VT-" + Date.now().toString().slice(-8);

    const order = {
      orderNumber: orderId,
      customer: {
        ...customer,
        phone,
      },
      items,
      subtotal,
      shipping: SHIPPING_CHARGE,
      total,
      paymentMethod: "Cash on Delivery",
      date: new Date().toISOString(),
    };

    localStorage.setItem(
      "void-theory-last-order",
      JSON.stringify(order)
    );

    localStorage.removeItem("void-theory-cart");

    window.dispatchEvent(new Event("cart-updated"));

    router.push("/order-confirmation");
  }

  function inputClass(error) {
    return `w-full h-[54px] border ${
      error ? "border-red-500" : "border-[#D9B99A]"
    } bg-transparent rounded-xl px-4 text-sm outline-none focus:border-[#4A100E]`;
  }

  function ErrorMessage({ message }) {
    if (!message) return null;

    return (
      <p className="mt-2 text-xs text-red-600" role="alert">
        {message}
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-[1200px] px-5 py-12">

        {/* BACK TO CART */}

        <Link
          href="/your-cart"
          className="inline-flex items-center justify-center border border-[#4A100E] text-[#4A100E] bg-transparent px-6 py-3 rounded-full text-xs tracking-widest font-medium transition-all duration-300 hover:bg-[#D9B99A] hover:text-[#4A100E]"
        >
          ← BACK TO CART
        </Link>

        <h1 className="mb-12 mt-7 text-4xl font-medium">
          Checkout
        </h1>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.2fr_0.9fr]">

          {/* LEFT SIDE */}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-10"
          >

            {/* CONTACT INFORMATION */}

            <section>
              <h2 className="mb-6 text-xl font-medium">
                Contact information
              </h2>

              <div className="space-y-5">

                {/* FULL NAME */}

                <div>
                  <label className="mb-2 block text-sm">
                    Full name
                  </label>

                  <input
                    ref={inputRefs.name}
                    type="text"
                    name="name"
                    value={customer.name}
                    onChange={updateCustomer}
                    placeholder="Enter your full name"
                    className={inputClass(errors.name)}
                  />

                  <ErrorMessage message={errors.name} />
                </div>

                {/* EMAIL */}

                <div>
                  <label className="mb-2 block text-sm">
                    Email address{" "}
                    <span className="text-[#79564D]">(Optional)</span>
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={customer.email}
                    onChange={updateCustomer}
                    placeholder="Enter your email (optional)"
                    className={inputClass(errors.email)}
                  />

                  <ErrorMessage message={errors.email} />
                </div>

                {/* PHONE */}

                <div>
                  <label className="mb-2 block text-sm">
                    Phone number
                  </label>

                  <input
                    ref={inputRefs.phone}
                    type="tel"
                    name="phone"
                    value={customer.phone}
                    onChange={updateCustomer}
                    placeholder="03XX XXXXXXX or +92 3XX XXXXXXX"
                    className={inputClass(errors.phone)}
                  />

                  <p className="mt-2 text-xs text-[#79564D]">
                    Enter a valid Pakistani mobile number.
                  </p>

                  <ErrorMessage message={errors.phone} />
                </div>

              </div>
            </section>

            {/* DELIVERY ADDRESS */}

            <section>
              <h2 className="mb-6 text-xl font-medium">
                Delivery address
              </h2>

              <div className="space-y-5">

                {/* ADDRESS */}

                <div>
                  <label className="mb-2 block text-sm">
                    Address
                  </label>

                  <input
                    ref={inputRefs.address}
                    type="text"
                    name="address"
                    value={customer.address}
                    onChange={updateCustomer}
                    placeholder="House number, street and area"
                    className={inputClass(errors.address)}
                  />

                  <ErrorMessage message={errors.address} />
                </div>

                {/* CITY */}

                <div>
                  <label className="mb-2 block text-sm">
                    City
                  </label>

                  <input
                    ref={inputRefs.city}
                    type="text"
                    name="city"
                    value={customer.city}
                    onChange={updateCustomer}
                    placeholder="Enter your city"
                    className={inputClass(errors.city)}
                  />

                  <ErrorMessage message={errors.city} />
                </div>

                {/* POSTAL CODE - OPTIONAL */}

                <div>
                  <label className="mb-2 block text-sm">
                    Postal code{" "}
                    <span className="text-[#79564D]">
                      (Optional)
                    </span>
                  </label>

                  <input
                    type="text"
                    name="postalCode"
                    value={customer.postalCode}
                    onChange={updateCustomer}
                    placeholder="Enter postal code (optional)"
                    className="w-full h-[54px] border border-[#D9B99A] bg-transparent rounded-xl px-4 text-sm outline-none focus:border-[#4A100E]"
                  />
                </div>

                {/* COUNTRY */}

                <div>
                  <label className="mb-2 block text-sm">
                    Country / Region
                  </label>

                  <input
                    type="text"
                    value="Pakistan"
                    readOnly
                    className="w-full h-[54px] border border-[#D9B99A] bg-transparent rounded-xl px-4 text-sm text-[#79564D] outline-none"
                  />
                </div>

              </div>
            </section>

            {/* SHIPPING METHOD */}

            <section>
              <h2 className="mb-5 text-xl font-medium">
                Shipping method
              </h2>

              <div className="flex min-h-[76px] items-center justify-between gap-4 rounded-xl border border-[#4A100E] bg-[#EEE4D9] px-5 py-4">

                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    checked
                    readOnly
                    className="accent-[#4A100E]"
                  />

                  <div>
                    <p className="text-sm font-medium">
                      Standard Delivery
                    </p>

                    <p className="mt-1 text-xs text-[#79564D]">
                      Flat shipping charges
                    </p>
                  </div>
                </div>

                <p className="whitespace-nowrap text-sm font-medium">
                  Rs. 300
                </p>

              </div>
            </section>

            {/* PAYMENT METHOD */}

            <section>
              <h2 className="mb-5 text-xl font-medium">
                Payment method
              </h2>

              <div className="flex min-h-[90px] items-center gap-3 rounded-xl border border-[#4A100E] bg-[#EEE4D9] px-5 py-4">

                <input
                  type="radio"
                  checked
                  readOnly
                  className="accent-[#4A100E]"
                />

                <div>
                  <p className="text-sm font-medium">
                    Cash on Delivery (COD)
                  </p>

                  <p className="mt-2 text-xs text-[#79564D]">
                    Pay when your order is delivered.
                  </p>
                </div>

              </div>
            </section>

            {/* PLACE ORDER */}

            <button
              type="submit"
              disabled={items.length === 0}
              className="w-full bg-[#4A100E] py-5 text-sm tracking-widest text-white transition hover:bg-[#641B17] disabled:cursor-not-allowed disabled:opacity-50"
            >
              PLACE ORDER · RS. {total.toLocaleString("en-PK")}
            </button>

          </form>

          {/* RIGHT SIDE: ORDER SUMMARY */}

          <aside className="rounded-xl bg-[#EEE4D9] p-7 lg:sticky lg:top-8">

            <h2 className="mb-8 text-xl font-medium">
              Order summary
            </h2>

            {items.length === 0 ? (
              <p className="text-sm text-[#79564D]">
                Your shopping cart is empty.
              </p>
            ) : (
              <div className="space-y-6">

                {items.map((item, index) => (
                  <div
                    key={`${item.id}-${item.size}-${index}`}
                    className="flex gap-4"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-[116px] w-[96px] rounded-lg border border-[#D9B99A] object-cover"
                    />

                    <div className="flex-1">
                      <div className="flex justify-between gap-3">
                        <p className="text-sm font-medium">
                          {item.name}
                        </p>

                        <p className="whitespace-nowrap text-sm">
                          Rs. {Number(item.price).toLocaleString("en-PK")}
                        </p>
                      </div>

                      <p className="mt-2 text-xs text-[#79564D]">
                        Size: {item.size}
                      </p>

                      <p className="mt-1 text-xs text-[#79564D]">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                  </div>
                ))}

              </div>
            )}

            <div className="my-7 border-t border-[#D9B99A]" />

            <div className="space-y-5 text-sm">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>
                  Rs. {subtotal.toLocaleString("en-PK")}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>
                  Rs. {items.length > 0 ? SHIPPING_CHARGE : 0}
                </span>
              </div>

            </div>

            <div className="my-6 border-t border-[#D9B99A]" />

            <div className="flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>
                Rs. {total.toLocaleString("en-PK")}
              </span>
            </div>

            <p className="mt-7 text-xs text-[#79564D]">
              Payment will be collected upon delivery.
            </p>

          </aside>

        </div>
      </div>
    </main>
  );
}
