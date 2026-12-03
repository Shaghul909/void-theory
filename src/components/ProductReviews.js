"use client";

import { useEffect, useState } from "react";
import { Star, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function ProductReviews({ productId }) {
  const [reviews, setReviews]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [name, setName]             = useState("");
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating]         = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage]       = useState("");

  // ── LOAD REVIEWS FROM SUPABASE ──────────────────────────
  async function loadReviews() {
    const { data, error } = await supabase
      .from("reviews")
      .select("id, name, rating, text, created_at")
      .eq("product_id", productId)
      .order("created_at", { ascending: false });

    if (!error && data) setReviews(data);
    setLoading(false);
  }

  useEffect(() => { loadReviews(); }, [productId]);

  // ── SUBMIT REVIEW ───────────────────────────────────────
  async function submitReview(e) {
    e.preventDefault();
    if (!name.trim() || !reviewText.trim()) {
      setMessage("Please complete all fields.");
      return;
    }

    setSubmitting(true);
    setMessage("");

    const { error } = await supabase.from("reviews").insert({
      product_id: productId,
      name: name.trim(),
      rating,
      text: reviewText.trim(),
    });

    setSubmitting(false);

    if (error) {
      setMessage("Unable to submit your review. Please try again.");
      return;
    }

    setName("");
    setReviewText("");
    setRating(5);
    setMessage("Thank you for sharing your experience!");
    loadReviews(); // refresh list immediately
  }

  const averageRating = reviews.length > 0
    ? (reviews.reduce((t, r) => t + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  const ratingLabel = { 1: "Poor", 2: "Fair", 3: "Good", 4: "Very Good", 5: "Excellent" };

  return (
    <section id="product-reviews" className="mt-20 scroll-mt-10 border-t border-[#DCCFC2] pt-12">

      {/* HEADING */}
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs tracking-[0.3em] text-[#98766A]">CUSTOMER FEEDBACK</p>
        <h2 className="text-3xl text-[#4A100E] md:text-4xl">Product Reviews</h2>
        <p className="mt-3 text-sm text-[#79564D]">Purchased this product? Share your experience with us.</p>

        <div className="mt-5 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1">
            {[1,2,3,4,5].map((s) => (
              <Star key={s} size={18} fill={s <= Math.round(Number(averageRating)) ? "#98766A" : "none"} color="#98766A" />
            ))}
          </div>
          <span className="text-sm text-[#79564D]">
            {averageRating} / 5 ({reviews.length} {reviews.length === 1 ? "review" : "reviews"})
          </span>
        </div>
      </div>

      {/* REVIEW FORM */}
      <div className="mx-auto mb-14 max-w-2xl bg-[#E9DED2] p-6 md:p-8">
        <h3 className="mb-6 text-xl text-[#4A100E]">Write a Review</h3>

        <form onSubmit={submitReview} className="space-y-5">
          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#4A100E]">YOUR NAME</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              maxLength={60}
              required
              className="w-full border border-[#DCCFC2] bg-[#F5EFE7] px-4 py-3 text-sm text-[#4A100E] outline-none focus:border-[#4A100E]"
            />
          </div>

          <div>
            <label className="mb-3 block text-xs tracking-widest text-[#4A100E]">YOUR RATING</label>
            <div className="flex gap-2">
              {[1,2,3,4,5].map((s) => (
                <button key={s} type="button" onClick={() => setRating(s)} aria-label={`Rate ${s} stars`}>
                  <Star size={27} fill={s <= rating ? "#4A100E" : "none"} color="#4A100E" />
                </button>
              ))}
            </div>
            <p className="mt-2 text-sm text-[#79564D]">{ratingLabel[rating]}</p>
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#4A100E]">YOUR REVIEW</label>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share your experience..."
              rows={4}
              maxLength={1000}
              required
              className="w-full resize-none border border-[#DCCFC2] bg-[#F5EFE7] px-4 py-3 text-sm text-[#4A100E] outline-none focus:border-[#4A100E]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 bg-[#4A100E] py-4 text-xs tracking-[0.2em] transition hover:bg-[#67231E] disabled:opacity-60"
            style={{ color: "#FBF8F3" }}
          >
            {submitting ? <><Loader2 size={14} className="animate-spin" /> SUBMITTING...</> : "SUBMIT REVIEW"}
          </button>

          {message && (
            <p role="status" className="text-center text-sm text-[#79564D]">{message}</p>
          )}
        </form>
      </div>

      {/* REVIEWS LIST */}
      <div className="mx-auto max-w-3xl">
        <h3 className="mb-6 text-xl text-[#4A100E]">Customer Experiences</h3>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={20} className="animate-spin text-[#98766A]" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="border-y border-[#DCCFC2] py-12 text-center">
            <p className="text-sm text-[#79564D]">No reviews yet. Be the first to share your experience.</p>
          </div>
        ) : (
          <div className="divide-y divide-[#DCCFC2]">
            {reviews.map((review) => (
              <article key={review.id} className="py-6">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-medium text-[#4A100E]">{review.name}</h4>
                  <span className="text-xs text-[#98766A]">
                    {new Date(review.created_at).toLocaleDateString("en-PK", {
                      day: "numeric", month: "long", year: "numeric",
                    })}
                  </span>
                </div>
                <div className="mb-3 flex gap-1">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={15} fill={s <= review.rating ? "#98766A" : "none"} color="#98766A" />
                  ))}
                </div>
                <p className="text-sm leading-7 text-[#79564D]">{review.text}</p>
              </article>
            ))}
          </div>
        )}
      </div>

    </section>
  );
}
