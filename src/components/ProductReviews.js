
"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

const ratingLabels = {
  1: "Poor",
  2: "Fair",
  3: "Good",
  4: "Very Good",
  5: "Excellent",
};

export default function ProductReviews({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");

  const storageKey = `void-theory-reviews-${productId}`;

  // LOAD APPROVED REVIEWS
  useEffect(() => {
    function loadReviews() {
      try {
        const savedReviews = JSON.parse(
          localStorage.getItem(storageKey) || "[]"
        );

        setReviews(
          savedReviews.filter(
            (review) => review.status === "approved"
          )
        );
      } catch {
        setReviews([]);
      }
    }

    loadReviews();

    window.addEventListener(
      "void-theory-reviews-updated",
      loadReviews
    );

    return () => {
      window.removeEventListener(
        "void-theory-reviews-updated",
        loadReviews
      );
    };
  }, [storageKey]);

  // CALCULATE AVERAGE RATING
  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (total, review) => total + review.rating,
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  // SUBMIT REVIEW
  function submitReview(event) {
    event.preventDefault();

    if (!name.trim() || !reviewText.trim()) {
      setMessage("Please complete all fields.");
      return;
    }

    try {
      const existingReviews = JSON.parse(
        localStorage.getItem(storageKey) || "[]"
      );

      const newReview = {
        id: Date.now(),
        name: name.trim(),
        rating,
        text: reviewText.trim(),
        date: new Date().toLocaleDateString("en-PK"),
        status: "pending",
      };

      // SAVE REVIEW FOR FUTURE ADMIN APPROVAL
      localStorage.setItem(
        storageKey,
        JSON.stringify([...existingReviews, newReview])
      );

      // NOTIFY PRODUCT RATING COMPONENT
      window.dispatchEvent(
        new Event("void-theory-reviews-updated")
      );

      setName("");
      setReviewText("");
      setRating(5);
      setMessage("Thank you for sharing your experience!");
    } catch {
      setMessage("Unable to submit your review. Please try again.");
    }
  }

  return (
    <section
      id="product-reviews"
      className="mt-20 scroll-mt-10 border-t border-[#DCCFC2] pt-12"
    >
      {/* REVIEW HEADING */}

      <div className="mb-10 text-center">
        <p className="mb-3 text-xs tracking-[0.3em] text-[#98766A]">
          CUSTOMER FEEDBACK
        </p>

        <h2 className="text-3xl text-[#4A100E] md:text-4xl">
          Product Reviews
        </h2>

        <p className="mt-3 text-sm text-[#79564D]">
          Purchased this product? Share your experience with us.
        </p>

        {/* AVERAGE RATING */}

        <div className="mt-5 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={18}
                fill={
                  star <= Math.round(Number(averageRating))
                    ? "#98766A"
                    : "none"
                }
                color="#98766A"
              />
            ))}
          </div>

          <span className="text-sm text-[#79564D]">
            {averageRating} / 5 ({reviews.length} reviews)
          </span>
        </div>
      </div>

      {/* REVIEW FORM */}

      <div className="mx-auto mb-14 max-w-2xl bg-[#E9DED2] p-6 md:p-8">
        <h3 className="mb-6 text-xl text-[#4A100E]">
          Write a Review
        </h3>

        <form onSubmit={submitReview} className="space-y-5">

          {/* CUSTOMER NAME */}

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#4A100E]">
              YOUR NAME
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
              maxLength={60}
              required
              className="w-full border border-[#DCCFC2] bg-[#F5EFE7] px-4 py-3 text-sm text-[#4A100E] outline-none focus:border-[#4A100E]"
            />
          </div>

          {/* STAR RATING */}

          <div>
            <label className="mb-3 block text-xs tracking-widest text-[#4A100E]">
              YOUR RATING
            </label>

            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  aria-pressed={rating === star}
                >
                  <Star
                    size={27}
                    fill={star <= rating ? "#4A100E" : "none"}
                    color="#4A100E"
                  />
                </button>
              ))}
            </div>

            <p className="mt-2 text-sm text-[#79564D]">
              {ratingLabels[rating]}
            </p>
          </div>

          {/* WRITTEN REVIEW */}

          <div>
            <label className="mb-2 block text-xs tracking-widest text-[#4A100E]">
              YOUR REVIEW
            </label>

            <textarea
              value={reviewText}
              onChange={(event) => setReviewText(event.target.value)}
              placeholder="Share your experience..."
              rows={4}
              maxLength={1000}
              required
              className="w-full resize-none border border-[#DCCFC2] bg-[#F5EFE7] px-4 py-3 text-sm text-[#4A100E] outline-none focus:border-[#4A100E]"
            />
          </div>

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="w-full bg-[#4A100E] py-4 text-xs tracking-[0.2em] text-white transition hover:bg-[#67231E]"
          >
            SUBMIT REVIEW
          </button>

          {/* SUCCESS MESSAGE */}

          {message && (
            <p
              role="status"
              className="text-center text-sm text-[#79564D]"
            >
              {message}
            </p>
          )}

          <p className="text-center text-xs leading-6 text-[#98766A]">
            Your feedback helps others make better choices.
          </p>
        </form>
      </div>

      {/* CUSTOMER REVIEWS */}

      <div className="mx-auto max-w-3xl">
        <h3 className="mb-6 text-xl text-[#4A100E]">
          Customer Experiences
        </h3>

        {reviews.length === 0 ? (
          <div className="border-y border-[#DCCFC2] py-12 text-center">
            <p className="text-sm text-[#79564D]">
              No reviews yet. Be the first to share your experience.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#DCCFC2]">
            {reviews.map((review) => (
              <article key={review.id} className="py-6">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="font-medium text-[#4A100E]">
                    {review.name}
                  </h4>

                  <span className="text-xs text-[#98766A]">
                    {review.date}
                  </span>
                </div>

                <div className="mb-3 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill={
                        star <= review.rating
                          ? "#98766A"
                          : "none"
                      }
                      color="#98766A"
                    />
                  ))}
                </div>

                <p className="text-sm leading-7 text-[#79564D]">
                  {review.text}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
