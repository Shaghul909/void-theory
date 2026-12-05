
"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowRight,
  Send,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);

    if (name === "email") {
      setEmailError("");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSubmitted(false);
    setSending(true);

    // Send via API
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      const data = await res.json();
      setSending(false);

      if (!res.ok || !data.success) {
        setEmailError(data.error || "Something went wrong. Please try again.");
        return;
      }

      setSubmitted(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSending(false);
      setEmailError("Network error. Please check your connection and try again.");
    }
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">

      {/* HERO SECTION */}
      <section className="contact-hero px-6 py-20 text-center md:py-28">

        <p className="mb-5 text-[11px] font-semibold tracking-[0.35em]">
          GET IN TOUCH
        </p>

        <h1 className="contact-heading font-serif text-5xl leading-tight md:text-7xl">
          Let's Start a
          <br />
          Conversation.
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#79564D] md:text-base">
          Have a question about our products, your order or
          something else? We'd love to hear from you.
        </p>

        <div className="mx-auto mt-9 h-[2px] w-16 bg-[#4A100E]" />

      </section>

      {/* CONTACT CONTENT */}

      <section className="mx-auto grid max-w-[1250px] grid-cols-1 gap-12 px-6 pb-24 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-16">

        {/* LEFT: CONTACT INFORMATION */}

        <div>

          <p className="mb-4 text-[11px] font-semibold tracking-[0.3em]">
            CONTACT INFORMATION
          </p>

          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            We're Here to Help.
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#79564D]">
            Whether you need assistance with an order, have
            a product enquiry or simply want to connect with us,
            our support team is here to help.
          </p>

          {/* PHONE */}

          <a
            href="tel:03322604333"
            className="mt-10 flex items-start gap-5 border-b border-[#D9B99A] pb-7 transition hover:opacity-70"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EDE2D6]">
              <Phone size={20} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-xs font-semibold tracking-widest">
                PHONE
              </p>

              <p className="mt-2 text-base">
                03322604333
              </p>

              <p className="mt-1 text-xs text-[#79564D]">
                Customer support
              </p>
            </div>
          </a>

          {/* EMAIL */}

          <a
            href="mailto:support@voidtheory.com"
            className="flex items-start gap-5 border-b border-[#D9B99A] py-7 transition hover:opacity-70"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EDE2D6]">
              <Mail size={20} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-xs font-semibold tracking-widest">
                EMAIL
              </p>

              <p className="mt-2 text-base">
                support@voidtheory.com
              </p>

              <p className="mt-1 text-xs text-[#79564D]">
                Send us your enquiries
              </p>
            </div>
          </a>

          {/* WHATSAPP */}

          <a
            href="https://wa.me/923322604333"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 bg-[#4A100E] px-7 py-4 text-xs font-medium tracking-widest !text-white transition duration-300 hover:bg-[#67231E]"
          >
            <MessageCircle size={17} />
            CHAT ON WHATSAPP
            <ArrowRight size={15} />
          </a>

        </div>

        {/* RIGHT: CONTACT FORM */}

        <div className="rounded-xl border border-[#D9B99A] bg-[#EEE4D9] p-6 md:p-10">

          <p className="mb-3 text-[11px] font-semibold tracking-[0.3em]">
            SEND US A MESSAGE
          </p>

          <h2 className="mb-8 font-serif text-3xl">
            How Can We Help?
          </h2>

          {submitted && (
            <div
              className="mb-7 border border-[#BDA18F] bg-[#E5D8C9] p-5 text-sm"
              role="status"
            >
              <p className="font-semibold text-[#4A100E]">
                Message sent.
              </p>
              <p className="mt-2 text-[#79564D]">
                We will get back to you within 24 hours. Check your inbox for a confirmation.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* NAME */}

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs font-medium tracking-wider"
              >
                FULL NAME
              </label>

              <input
                id="name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="h-14 w-full rounded-lg border border-[#D9B99A] bg-[#F5EFE7] px-4 text-sm text-[#4A100E] outline-none transition placeholder:text-[#98766A] focus:border-[#4A100E]"
              />
            </div>

            {/* EMAIL */}

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs font-medium tracking-wider"
              >
                EMAIL ADDRESS
              </label>

              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                required
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "email-error" : undefined}
                className={`h-14 w-full rounded-lg border ${
                  emailError
                    ? "border-red-500"
                    : "border-[#D9B99A]"
                } bg-[#F5EFE7] px-4 text-sm text-[#4A100E] outline-none transition placeholder:text-[#98766A] focus:border-[#4A100E]`}
              />

              {emailError && (
                <p
                  id="email-error"
                  className="mt-2 text-xs text-red-600"
                  role="alert"
                >
                  {emailError}
                </p>
              )}
            </div>

            {/* SUBJECT */}

            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-xs font-medium tracking-wider"
              >
                SUBJECT
              </label>

              <select
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                required
                className="h-14 w-full rounded-lg border border-[#D9B99A] bg-[#F5EFE7] px-4 text-sm text-[#4A100E] outline-none transition focus:border-[#4A100E]"
              >
                <option value="" disabled>
                  Select a subject
                </option>

                <option value="Order Enquiry">
                  Order Enquiry
                </option>

                <option value="Product Enquiry">
                  Product Enquiry
                </option>

                <option value="Delivery & Shipping">
                  Delivery & Shipping
                </option>

                <option value="Returns & Exchanges">
                  Returns & Exchanges
                </option>

                <option value="Other">
                  Other
                </option>
              </select>
            </div>

            {/* MESSAGE */}

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-medium tracking-wider"
              >
                YOUR MESSAGE
              </label>

              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us how we can help..."
                required
                rows={6}
                className="w-full resize-y rounded-lg border border-[#D9B99A] bg-[#F5EFE7] px-4 py-4 text-sm text-[#4A100E] outline-none transition placeholder:text-[#98766A] focus:border-[#4A100E]"
              />
            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={sending}
              className="flex w-full items-center justify-center gap-3 bg-[#4A100E] py-5 text-xs font-semibold tracking-[0.2em] !text-white transition duration-300 hover:bg-[#67231E] disabled:opacity-60"
            >
              {sending ? "SENDING..." : "SEND MESSAGE"}
              {!sending && <Send size={16} />}
            </button>

            <p className="text-center text-[10px] tracking-wide text-[#79564D]">
              WE APPRECIATE YOU GETTING IN TOUCH WITH VOID THEORY.
            </p>

          </form>

        </div>

      </section>

      {/* CLOSING BRAND SECTION */}

      <section className="border-t border-[#D9B99A] px-6 py-16 text-center">

        <p className="mb-4 text-[10px] tracking-[0.35em]">
          VOID THEORY
        </p>

        <h2 className="font-serif text-4xl md:text-5xl">
          Beyond the Ordinary.
        </h2>

        <p className="mt-5 text-xs tracking-[0.25em] text-[#79564D]">
          MADE IN PAKISTAN
        </p>

      </section>

    </main>
  );
}
