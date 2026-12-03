"use client";

import { useState } from "react";
import { Star, Trash2 } from "lucide-react";

export default function AdminReviewsClient({ reviews: initial }) {
  const [reviews, setReviews] = useState(initial);
  const [deleting, setDeleting] = useState(null);

  async function handleDelete(id) {
    if (!confirm("Delete this review? This cannot be undone.")) return;

    setDeleting(id);

    const res = await fetch(`/api/admin/reviews/${id}`, { method: "DELETE" });

    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== id));
    } else {
      alert("Failed to delete review. Please try again.");
    }

    setDeleting(null);
  }

  if (reviews.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-sm text-[#555]">No reviews yet.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#1f1f1f] overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#1f1f1f] bg-[#141414]">
            <th className="px-5 py-3 text-left text-xs tracking-widest text-[#555]">PRODUCT</th>
            <th className="px-5 py-3 text-left text-xs tracking-widest text-[#555]">CUSTOMER</th>
            <th className="px-5 py-3 text-left text-xs tracking-widest text-[#555]">RATING</th>
            <th className="px-5 py-3 text-left text-xs tracking-widest text-[#555]">REVIEW</th>
            <th className="px-5 py-3 text-left text-xs tracking-widest text-[#555]">DATE</th>
            <th className="px-5 py-3 text-left text-xs tracking-widest text-[#555]">ACTION</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1a1a1a]">
          {reviews.map((review) => (
            <tr key={review.id} className="bg-[#111] hover:bg-[#161616] transition">
              <td className="px-5 py-4">
                <p className="font-medium text-white">{review.products?.name || "—"}</p>
                <p className="text-xs text-[#555]">{review.products?.slug}</p>
              </td>
              <td className="px-5 py-4 text-[#aaa]">{review.name}</td>
              <td className="px-5 py-4">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map((s) => (
                    <Star
                      key={s}
                      size={13}
                      fill={s <= review.rating ? "#D9B99A" : "none"}
                      color="#D9B99A"
                    />
                  ))}
                </div>
                <p className="mt-1 text-xs text-[#555]">{review.rating}/5</p>
              </td>
              <td className="px-5 py-4 max-w-xs">
                <p className="text-[#aaa] line-clamp-2 leading-6">{review.text}</p>
              </td>
              <td className="px-5 py-4 text-xs text-[#555] whitespace-nowrap">
                {new Date(review.created_at).toLocaleDateString("en-PK", {
                  day: "numeric", month: "short", year: "numeric",
                })}
              </td>
              <td className="px-5 py-4">
                <button
                  onClick={() => handleDelete(review.id)}
                  disabled={deleting === review.id}
                  className="flex items-center gap-1.5 rounded border border-red-900 px-3 py-1.5 text-xs text-red-400 transition hover:bg-red-900/30 disabled:opacity-50"
                >
                  <Trash2 size={13} />
                  {deleting === review.id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
