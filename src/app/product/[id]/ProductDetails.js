"use client";

import { useEffect, useState } from "react";
import BackButton from "@/components/BackButton";
import Link from "next/link";
import ProductReviews from "@/components/ProductReviews";
import ProductRating from "@/components/ProductRating";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

const SIZES = ["S", "M", "L", "XL"];

export default function ProductDetails({ product, stockMap }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [viewerCount, setViewerCount] = useState(12);

  const collectionPath =
    product.collection === "hoodies" ? "/hoodies" : "/t-shirts";

  // Auto-select the first size that has stock
  useEffect(() => {
    const firstAvailable = SIZES.find(
      (size) => (stockMap[size] ?? 0) > 0
    );
    setSelectedSize(firstAvailable || null);
    setQuantity(1);
    setMessage("");
    setSelectedImage(0);
  }, [product.slug]);

  // Max quantity for selected size
  const maxQuantity = selectedSize ? (stockMap[selectedSize] ?? 0) : 0;

  // IMAGE ZOOM — keyboard controls
  useEffect(() => {
    if (!zoomOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") { setZoomOpen(false); setZoomLevel(1); }
      if (event.key === "+" || event.key === "=") setZoomLevel((l) => Math.min(l + 0.25, 3));
      if (event.key === "-") setZoomLevel((l) => Math.max(l - 0.25, 1));
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomOpen]);

  // SIZE GUIDE — keyboard controls
  useEffect(() => {
    if (!sizeGuideOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") setSizeGuideOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sizeGuideOpen]);

  // Simulated live viewer count
  useEffect(() => {
    function randomCount() { return Math.floor(Math.random() * 23) + 8; }
    setViewerCount(randomCount());
    const interval = setInterval(() => setViewerCount(randomCount()), 10000);
    return () => clearInterval(interval);
  }, []);

  function openZoom() { setZoomLevel(1); setZoomOpen(true); }
  function closeZoom() { setZoomOpen(false); setZoomLevel(1); }

  function addToCart() {
    if (!selectedSize) {
      setMessage("Please select a size.");
      setTimeout(() => setMessage(""), 2500);
      return;
    }

    try {
      const cart = JSON.parse(localStorage.getItem("void-theory-cart") || "[]");

      const existing = cart.find(
        (item) => item.id === product.slug && item.size === selectedSize
      );

      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({
          id: product.slug,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size: selectedSize,
          quantity,
        });
      }

      localStorage.setItem("void-theory-cart", JSON.stringify(cart));
      window.dispatchEvent(new Event("cart-updated"));

      setMessage("Added to your cart");
      setTimeout(() => setMessage(""), 2500);
    } catch {
      setMessage("Something went wrong. Please try again.");
      setTimeout(() => setMessage(""), 2500);
    }
  }

  function addToWishlist() {
    try {
      const wishlist = JSON.parse(
        localStorage.getItem("void-theory-wishlist") || "[]"
      );

      const alreadySaved = wishlist.find((item) => item.id === product.slug);

      if (alreadySaved) {
        setMessage("Already in your wishlist");
      } else {
        wishlist.push({
          id: product.slug,
          name: product.name,
          price: product.price,
          image: product.images[0],
        });

        localStorage.setItem("void-theory-wishlist", JSON.stringify(wishlist));
        setMessage("Added to your wishlist");
      }

      setTimeout(() => setMessage(""), 2500);
    } catch {
      setMessage("Something went wrong. Please try again.");
      setTimeout(() => setMessage(""), 2500);
    }
  }

  // Check if all sizes are sold out
  const totalStock = SIZES.reduce((sum, size) => sum + (stockMap[size] ?? 0), 0);
  const allSoldOut = totalStock === 0;

  // Color swatch
  const colorSwatchClass =
    product.slug === "memories"
      ? "bg-[#164A35]"
      : product.slug === "grey-fleece"
      ? "bg-gradient-to-br from-gray-400 to-black"
      : "bg-black";

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-[1450px] px-6 py-8 md:px-12 lg:px-16">

        {/* BACK BUTTON */}
        <div className="mb-6">
          <BackButton href={collectionPath} />
        </div>

        {/* BREADCRUMBS */}
        <nav aria-label="Breadcrumb" className="mb-10 text-xs tracking-widest text-[#98766A]">
          <Link href="/" className="hover:opacity-70">HOME</Link>
          <span className="mx-3">/</span>
          <Link href={collectionPath} className="hover:opacity-70">
            {product.collection.toUpperCase()}
          </Link>
          <span className="mx-3">/</span>
          <span>{product.name.toUpperCase()}</span>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

          {/* ── PRODUCT GALLERY ── */}
          <section>
            <div className="group relative aspect-[4/5] overflow-hidden bg-[#E9DED2]">
              <button
                type="button"
                onClick={openZoom}
                aria-label="Zoom image"
                className="h-full w-full cursor-zoom-in"
              >
                <img
                  src={product.images[selectedImage]}
                  alt={`${product.name} — view ${selectedImage + 1}`}
                  className="h-full w-full object-cover transition duration-500"
                />
              </button>

              <button
                type="button"
                onClick={openZoom}
                aria-label="Open zoom view"
                className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#F5EFE7] px-4 py-3 text-[10px] tracking-widest opacity-100 transition hover:bg-[#4A100E] hover:text-white md:opacity-0 md:group-hover:opacity-100"
              >
                <ZoomIn size={15} />
                ZOOM IMAGE
              </button>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 grid grid-cols-2 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  className={`aspect-square overflow-hidden border transition ${
                    selectedImage === index
                      ? "border-[#4A100E]"
                      : "border-transparent hover:border-[#D9B99A]"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} — view ${index + 1}`}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </button>
              ))}
            </div>

            <p className="mt-3 text-center text-[10px] tracking-widest text-[#98766A]">
              CLICK IMAGE TO ZOOM
            </p>
          </section>

          {/* ── PRODUCT INFO ── */}
          <section className="lg:sticky lg:top-10 lg:self-start">
            <p className="mb-5 text-xs tracking-[0.25em] text-[#98766A]">
              {product.category}
            </p>

            <h1 className="text-4xl leading-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-lg">
              Rs. {product.price.toLocaleString("en-PK")}
            </p>

            <ProductRating productId={product.slug} />

            {/* Live viewer count */}
            <div className="mt-4 flex items-center gap-2 text-sm text-[#79564D]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
              </span>
              <span>
                <strong className="font-semibold text-[#4A100E]">
                  {viewerCount} people
                </strong>{" "}
                are viewing this product
              </span>
            </div>

            <div className="my-8 border-t border-[#DCCFC2]" />

            {/* Color */}
            <div className="mb-8">
              <div className="mb-4 flex justify-between text-xs tracking-widest">
                <span>COLOR</span>
                <span>{product.color}</span>
              </div>
              <div className={`h-8 w-8 rounded-full border border-[#98766A] ring-2 ring-[#F5EFE7] ring-offset-2 ring-offset-[#4A100E] ${colorSwatchClass}`} />
            </div>

            {/* Size selection */}
            <div className="mb-8">
              <div className="mb-4 flex items-center justify-between text-xs tracking-widest">
                <span>SELECT SIZE</span>

                {product.collection === "t-shirts" && (
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="rounded-full bg-[#4A100E] px-5 py-2.5 text-xs font-medium tracking-wide text-white transition duration-300 hover:bg-[#67231E]"
                  >
                    SIZE GUIDE
                  </button>
                )}
              </div>

              <div className="flex gap-3">
                {SIZES.map((size) => {
                  const qty = stockMap[size] ?? 0;
                  const outOfStock = qty === 0;
                  const isSelected = selectedSize === size;

                  return (
                    <button
                      key={size}
                      onClick={() => !outOfStock && setSelectedSize(size)}
                      disabled={outOfStock}
                      aria-pressed={isSelected}
                      title={outOfStock ? "Out of stock" : `Size ${size}`}
                      className={`relative h-14 w-14 border text-sm transition ${
                        outOfStock
                          ? "cursor-not-allowed border-[#DCCFC2] text-[#C4B5A8] opacity-50"
                          : isSelected
                          ? "border-[#4A100E] bg-[#4A100E] text-[#F5EFE7]"
                          : "border-[#DCCFC2] hover:border-[#4A100E]"
                      }`}
                    >
                      {size}
                      {outOfStock && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="absolute h-px w-10 rotate-45 bg-[#C4B5A8]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedSize && (
                <p className="mt-3 text-xs text-[#79564D]">
                  {maxQuantity <= 3
                    ? `Only ${maxQuantity} left in size ${selectedSize}`
                    : `Size ${selectedSize} available`}
                </p>
              )}
            </div>

            {/* Quantity */}
            {!allSoldOut && (
              <div className="mb-8">
                <p className="mb-4 text-xs tracking-widest">QUANTITY</p>

                <div className="flex h-12 w-36 items-center justify-between border border-[#DCCFC2] px-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="text-xl"
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                    aria-label="Increase quantity"
                    disabled={quantity >= maxQuantity}
                    className="text-xl disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Add to cart */}
            {allSoldOut ? (
              <button
                disabled
                className="w-full cursor-not-allowed bg-[#DCCFC2] py-5 text-xs tracking-[0.2em] text-[#98766A]"
              >
                SOLD OUT
              </button>
            ) : (
              <button
                onClick={addToCart}
                disabled={!selectedSize}
                className="w-full bg-[#4A100E] py-5 text-xs tracking-[0.2em] text-white transition duration-300 hover:bg-[#67231E] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
              >
                ADD TO CART — Rs.{" "}
                {(product.price * quantity).toLocaleString("en-PK")}
              </button>
            )}

            {/* Add to wishlist */}
            <button
              onClick={addToWishlist}
              className="mt-3 w-full border border-[#4A100E] py-5 text-xs tracking-[0.2em] text-[#4A100E] transition duration-300 hover:bg-[#4A100E] hover:text-white"
            >
              ♡ ADD TO WISHLIST
            </button>

            {/* Feedback message */}
            {message && (
              <div
                role="status"
                className="mt-4 border border-[#DCCFC2] bg-[#E9DED2] p-4 text-center text-sm"
              >
                ✓ {message}
              </div>
            )}

            <div className="my-8 border-t border-[#DCCFC2]" />

            <ul className="space-y-4 text-sm text-[#79564D]">
              <li>✓ Cash on Delivery</li>
              <li>✓ Made in Pakistan</li>
              <li>✓ Free returns within 7 days</li>
            </ul>

            <div className="my-8 border-t border-[#DCCFC2]" />

            <details className="border-b border-[#DCCFC2] py-5">
              <summary className="cursor-pointer text-xs tracking-widest">
                PRODUCT DETAILS
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#79564D]">
                {product.description}
              </p>
            </details>

            <details className="border-b border-[#DCCFC2] py-5">
              <summary className="cursor-pointer text-xs tracking-widest">
                DELIVERY & RETURNS
              </summary>
              <p className="mt-4 text-sm leading-7 text-[#79564D]">
                Cash on Delivery available across Pakistan. Standard
                delivery charges of Rs. 300 apply. Returns accepted
                within 7 days of delivery for unused items in original
                condition.
              </p>
            </details>
          </section>

        </div>
      </div>

      {/* ── IMAGE ZOOM MODAL ── */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-8"
          onClick={closeZoom}
        >
          <div
            className="absolute right-4 top-4 z-10 flex items-center gap-2 md:right-8 md:top-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomLevel((l) => Math.max(l - 0.25, 1))}
              disabled={zoomLevel <= 1}
              aria-label="Zoom out"
              className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition hover:bg-white hover:text-black disabled:opacity-30"
            >
              <ZoomOut size={19} />
            </button>

            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              aria-label="Reset zoom"
              className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition hover:bg-white hover:text-black"
            >
              <RotateCcw size={17} />
            </button>

            <button
              type="button"
              onClick={() => setZoomLevel((l) => Math.min(l + 0.25, 3))}
              disabled={zoomLevel >= 3}
              aria-label="Zoom in"
              className="flex h-11 w-11 items-center justify-center border border-white/40 text-white transition hover:bg-white hover:text-black disabled:opacity-30"
            >
              <ZoomIn size={19} />
            </button>

            <button
              type="button"
              onClick={closeZoom}
              aria-label="Close zoom"
              className="ml-2 flex h-11 w-11 items-center justify-center bg-white text-black transition hover:bg-[#D9B99A]"
            >
              <X size={22} />
            </button>
          </div>

          <div
            className="flex h-full w-full items-center justify-center overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={product.images[selectedImage]}
              alt={`${product.name} — enlarged`}
              onDoubleClick={() => setZoomLevel((l) => (l === 1 ? 2 : 1))}
              style={{ transform: `scale(${zoomLevel})`, transition: "transform 300ms ease" }}
              className="max-h-[85vh] max-w-full cursor-zoom-in object-contain"
            />
          </div>

          <p className="absolute bottom-5 left-0 right-0 text-center text-[10px] tracking-widest text-white/70">
            {Math.round(zoomLevel * 100)}% ZOOM · PRESS ESC TO CLOSE · DOUBLE-CLICK TO TOGGLE
          </p>
        </div>
      )}

      {/* ── SIZE GUIDE MODAL ── */}
      {sizeGuideOpen && product.collection === "t-shirts" && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-auto bg-[#F5EFE7] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              aria-label="Close size guide"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-[#4A100E] text-white"
            >
              <X size={20} />
            </button>

            <img
              src="/images/size-guide.png"
              alt="VOID THEORY T-shirt size guide"
              className="h-auto max-h-[85vh] w-full object-contain"
            />
          </div>
        </div>
      )}

      {/* ── REVIEWS ── */}
      <div className="mx-auto max-w-[1450px] px-6 md:px-12 lg:px-16">
        <ProductReviews productId={product.slug} />
      </div>
    </main>
  );
}
