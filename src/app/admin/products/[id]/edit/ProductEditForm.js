"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import ImageUploader from "@/components/admin/ImageUploader";

const SIZES = ["S", "M", "L", "XL"];

export default function ProductEditForm({ product, stockMap }) {
  const router = useRouter();

  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description || "");
  const [price, setPrice] = useState(product.price.toString());
  const [isActive, setIsActive] = useState(product.is_active);
  const [images, setImages] = useState(product.images || []);
  const [stock, setStock] = useState({
    S: stockMap.S ?? 0,
    M: stockMap.M ?? 0,
    L: stockMap.L ?? 0,
    XL: stockMap.XL ?? 0,
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  async function handleSave() {
    if (!name.trim()) {
      setMessage({ type: "error", text: "Product name is required." });
      return;
    }

    const parsedPrice = parseInt(price, 10);
    if (!parsedPrice || parsedPrice < 1) {
      setMessage({ type: "error", text: "Please enter a valid price." });
      return;
    }

    setSaving(true);
    setMessage({ type: "", text: "" });

    const response = await fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description, price: parsedPrice, isActive, images, stock }),
    });

    const data = await response.json();
    setSaving(false);

    if (!response.ok) {
      setMessage({ type: "error", text: data.error || "Failed to save." });
      return;
    }

    setMessage({ type: "success", text: "Product saved successfully." });
    router.refresh();
  }

  function inputClass(hasError) {
    return `w-full rounded-lg border ${
      hasError ? "border-red-700" : "border-[#2a2a2a]"
    } bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition`;
  }

  return (
    <>
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <Link href="/admin/products" className="text-xs text-[#555] hover:text-white">
          ← Products
        </Link>
        <span className="text-[#333]">/</span>
        <span className="text-sm font-semibold">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">

        {/* LEFT */}
        <div className="space-y-6">

          {/* Basic info */}
          <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
            <h2 className="mb-6 font-semibold">Product details</h2>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs tracking-widest text-[#555]">
                  NAME
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass(false)}
                />
              </div>

              <div>
                <label className="mb-2 block text-xs tracking-widest text-[#555]">
                  DESCRIPTION
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full resize-y rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs tracking-widest text-[#555]">
                  PRICE (RS.)
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  min="1"
                  className={inputClass(false)}
                />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
            <h2 className="mb-2 font-semibold">Product images</h2>
            <p className="mb-5 text-xs text-[#555]">First image is the main photo shown on the shop. Reorder with ↑↓.</p>
            <ImageUploader value={images} onChange={setImages} />
          </div>

          {/* Stock management */}
          <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
            <h2 className="mb-6 font-semibold">Stock per size</h2>

            <div className="grid grid-cols-4 gap-4">
              {SIZES.map((size) => (
                <div key={size}>
                  <label className="mb-2 block text-center text-xs tracking-widest text-[#555]">
                    {size}
                  </label>
                  <input
                    type="number"
                    value={stock[size]}
                    min="0"
                    onChange={(e) =>
                      setStock((prev) => ({
                        ...prev,
                        [size]: Math.max(0, parseInt(e.target.value) || 0),
                      }))
                    }
                    className="w-full rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-3 py-3 text-center text-sm text-white outline-none focus:border-[#D9B99A] transition"
                  />
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-[#555]">
              Set to 0 to mark a size as out of stock.
            </p>
          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-6">

          {/* Status + save */}
          <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
            <h2 className="mb-5 font-semibold">Visibility</h2>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">
                  {isActive ? "Active" : "Inactive"}
                </p>
                <p className="mt-1 text-xs text-[#666]">
                  {isActive
                    ? "Visible on the store."
                    : "Hidden from customers."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsActive((v) => !v)}
                className={`relative h-6 w-11 rounded-full transition ${
                  isActive ? "bg-[#D9B99A]" : "bg-[#2a2a2a]"
                }`}
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                    isActive ? "left-[22px]" : "left-0.5"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Product info (read only) */}
          <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6 text-sm">
            <h2 className="mb-4 font-semibold">Info</h2>

            <div className="space-y-3 text-[#888]">
              <div className="flex justify-between">
                <span>Slug</span>
                <span className="font-mono text-xs text-[#D9B99A]">{product.slug}</span>
              </div>
              <div className="flex justify-between">
                <span>Collection</span>
                <span className="capitalize">{product.collection}</span>
              </div>
              <div className="flex justify-between">
                <span>Color</span>
                <span>{product.color}</span>
              </div>
            </div>
          </div>

          {/* Save button */}
          {message.text && (
            <div
              className={`rounded-lg border px-4 py-3 text-sm ${
                message.type === "error"
                  ? "border-red-800 bg-red-950 text-red-400"
                  : "border-green-800 bg-green-950 text-green-400"
              }`}
            >
              {message.text}
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={saving}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9B99A] py-3 text-sm font-semibold text-[#0F0F0F] transition hover:bg-[#c9a98a] disabled:opacity-40"
          >
            {saving ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                Saving…
              </>
            ) : (
              "Save changes"
            )}
          </button>

        </div>
      </div>
    </>
  );
}
