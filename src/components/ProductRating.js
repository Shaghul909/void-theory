
"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

export default function ProductRating({ productId }) {
  const [reviews, setReviews] = useState([]);

  const storageKey = `void-theory-reviews-${productId}`;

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

    window.addEventListener("void-theory-reviews-updated", loadReviews);

    return () => {
      window.removeEventListener(
        "void-theory-reviews-updated",
        loadReviews
      );
    };
  }, [storageKey]);

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((total, review) => total + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  function goToReviews() {
    document.getElementById("product-reviews")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <button
      type="button"
      onClick={goToReviews}
      className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[#79564D] transition hover:opacity-70"
      aria-label="View product reviews"
    >
      <span className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={17}
            fill={
              star <= Math.round(Number(averageRating))
                ? "#98766A"
                : "none"
            }
            color="#98766A"
          />
        ))}
      </span>

      <span>
        <strong className="font-semibold text-[#4A100E]">
          {averageRating} / 5
        </strong>
        {" "}({reviews.length} reviews)
      </span>
    </button>
  );
}
