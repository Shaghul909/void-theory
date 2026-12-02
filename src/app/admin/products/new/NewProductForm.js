"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";

const SIZES = ["S", "M", "L", "XL"];

export default function NewProductForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [collection, setCollection] = useState("t-shirts");
  const [category, setCategory] = useState("");
  const [color, setColor] = useState("");
  const [imageUrls, setImageUrls] = useState("");
  const [stock, setStock] = useState({ S: 10, M: 10, L: 10, XL: 10 });

  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");

  function generateSlug(value) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
  }

  function handleNameChange(e) {
    setName(e.target.value);
    if (!slug) setSlug(generateSlug(e.target.value));
  }

  function validate() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!slug.trim()) newErrors.slug = "Slug is required.";
    if (!/^[a-z0-9-]+$/.test(slug)) newErrors.slug = "Slug must be lowercase letters, numbers and hyphens only.";
    if (!price || parseInt(price) < 1) newErrors.price = "Valid price required.";
    if (!category.trim()) newErrors.category = "Category label required.";
    if (!imageUrls.trim()) newErrors.imageUrls = "At least one image URL is required.";
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);

    const images = imageUrls
      .split("\n")
      .map((u) => u.trim())
      .filter(Boolean);

    const response = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        slug: slug.trim(),
        description: description.trim(),
        price: parseInt(price),
        collection,
        category: category.trim(),
        color: color.trim(),
        images,
        stock,
      }),
    });

    const data = await response.json();
    setSaving(false);

    if (!response.ok) {
      setServerError(data.error || "Failed to create product.");
      return;
    }

    router.push("/admin/products");
  }

  function inputClass(field) {
    return `w-full rounded-lg border ${
      errors[field] ? "border-red-700" : "border-[#2a2a2a]"
    } bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition`;
  }

  function FieldError({ field }) {
    if (!errors[field]) return null;
    return <p className="mt-1.5 text-xs text-red-400">{errors[field]}</p>;
  }

  return (
    <>
      <div className="mb-8 flex items-center gap-4">
        <Link href="/admin/products" className="text-xs text-[#555] hover:text-white">
          ← Products
        </Link>
        <span className="text-[#333]">/</span>
        <span className="text-sm font-semibold">New product</span>
      </div>

      {serverError && (
        <div className="mb-6 rounded-lg border border-red-800 bg-red-950 px-4 py-3 text-sm text-red-400">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">

          {/* LEFT */}
          <div className="space-y-6">

            <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
              <h2 className="mb-6 font-semibold">Product details</h2>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-xs tracking-widest text-[#555]">NAME</label>
                  <input type="text" value={name} onChange={handleNameChange} className={inputClass("name")} />
                  <FieldError field="name" />
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-widest text-[#555]">
                    SLUG <span className="normal-case text-[#555]">(URL identifier — lowercase, hyphens only)</span>
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(generateSlug(e.target.value))}
                    className={inputClass("slug")}
                    placeholder="e.g. my-new-tshirt"
                  />
                  <FieldError field="slug" />
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-widest text-[#555]">DESCRIPTION</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full resize-y rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-xs tracking-widest text-[#555]">PRICE (RS.)</label>
                    <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} min="1" className={inputClass("price")} />
                    <FieldError field="price" />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs tracking-widest text-[#555]">COLLECTION</label>
                    <select
                      value={collection}
                      onChange={(e) => setCollection(e.target.value)}
                      className="w-full rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition"
                    >
                      <option value="t-shirts">T-shirts</option>
                      <option value="hoodies">Hoodies</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-xs tracking-widest text-[#555]">
                      CATEGORY LABEL
                    </label>
                    <input
                      type="text"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="e.g. THE URDU SERIES"
                      className={inputClass("category")}
                    />
                    <FieldError field="category" />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs tracking-widest text-[#555]">COLOR</label>
                    <input
                      type="text"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      placeholder="e.g. Black"
                      className="w-full rounded-lg border border-[#2a2a2a] bg-[#1a1a1a] px-4 py-3 text-sm text-white outline-none focus:border-[#D9B99A] transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs tracking-widest text-[#555]">
                    IMAGE URLS <span className="normal-case text-[#555]">(one per line, in display order)</span>
                  </label>
                  <textarea
                    value={imageUrls}
                    onChange={(e) => setImageUrls(e.target.value)}
                    rows={4}
                    placeholder="/images/my-product-back.png&#10;/images/my-product-front.png"
                    className={`w-full resize-y rounded-lg border ${errors.imageUrls ? "border-red-700" : "border-[#2a2a2a]"} bg-[#1a1a1a] px-4 py-3 font-mono text-sm text-white outline-none focus:border-[#D9B99A] transition`}
                  />
                  <FieldError field="imageUrls" />
                </div>
              </div>
            </div>

            {/* Stock */}
            <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
              <h2 className="mb-6 font-semibold">Initial stock</h2>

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
            </div>

          </div>

          {/* RIGHT */}
          <div>
            <div className="rounded-xl border border-[#1f1f1f] bg-[#111] p-6">
              <h2 className="mb-5 font-semibold">Publish</h2>

              <p className="mb-5 text-sm text-[#666]">
                The product will be visible immediately after saving.
              </p>

              <button
                type="submit"
                disabled={saving}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D9B99A] py-3 text-sm font-semibold text-[#0F0F0F] transition hover:bg-[#c9a98a] disabled:opacity-40"
              >
                {saving ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Creating…
                  </>
                ) : (
                  "Create product"
                )}
              </button>
            </div>
          </div>

        </div>
      </form>
    </>
  );
}
