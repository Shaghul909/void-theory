"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export default function OrderStatusUpdater({ orderId, currentStatus }) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleUpdate() {
    if (status === currentStatus) return;

    setSaving(true);
    setMessage("");

    const response = await fetch(`/api/admin/orders/${orderId}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    const data = await response.json();
    setSaving(false);

    if (!response.ok) {
      setMessage(data.error || "Failed to update status.");
      return;
    }

    setMessage("Status updated.");
    router.refresh();

    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
      <h2 className="mb-5 font-semibold">Update status</h2>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <button
        onClick={handleUpdate}
        disabled={saving || status === currentStatus}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9B99A] py-3 text-sm font-semibold text-[#0F0F0F] transition hover:bg-[#c9a98a] disabled:opacity-40"
      >
        {saving ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Saving…
          </>
        ) : (
          "Save status"
        )}
      </button>

      {message && (
        <p className="mt-3 text-center text-xs text-green-400">{message}</p>
      )}
    </div>
  );
}
