"use client";

import { use, useEffect, useState } from "react";
import BackButton from "@/components/BackButton";
import Link from "next/link";
import ProductReviews from "@/components/ProductReviews";
import ProductRating from "@/components/ProductRating";
import { X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

const products = {
  khuwaaish: {
    name: "Khuwaaish Box-Fit T-Shirt",
    price: 2399,
    category: "THE URDU SERIES",
    color: "Black",
    collection: "t-shirts",
    images: [
      "/images/khuwaaish-back.png",
      "/images/khuwaaish-front.png",
    ],
    description:
      "A statement piece inspired by Urdu expression, culture and identity. Featuring distinctive artwork on the back, designed to carry meaning beyond the ordinary.",
  },

  sabr: {
    name: "Sabr Box-Fit T-Shirt",
    price: 2399,
    category: "THE URDU SERIES",
    color: "Black",
    collection: "t-shirts",
    images: [
      "/images/sabr-back.png",
      "/images/sabr-front.png",
    ],
    description:
      "A graphic box-fit T-shirt inspired by patience, expression and the beauty of Urdu culture. Featuring a monochrome artistic design on the back.",
  },

  memories: {
    name: "Currency of Memories Hoodie",
    price: 2899,
    category: "HOODIE COLLECTION",
    color: "Bottle Green",
    collection: "hoodies",
    images: [
      "/images/memories-front.png",
      "/images/memories-back.png",
    ],
    description:
      "The Currency of Memories Hoodie from VOID THEORY, featuring the brand logo on the front and Bad Ideas Good Stories artwork on the back.",
  },

  "grey-fleece": {
    name: "Grey Fleece Hoodie",
    price: 2499,
    category: "HOODIE COLLECTION",
    color: "Grey / Black",
    collection: "hoodies",
    images: [
      "/images/grey-fleece-front.png",
      "/images/grey-fleece-back.png",
    ],
    description:
      "The Grey Fleece Hoodie from VOID THEORY, featuring a clean colour-block design and signature branding.",
  },
};

export default function ProductDetails({ params }) {
  const { id } = use(params);
  const product = products[id];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [viewerCount, setViewerCount] = useState(12);

  const collectionPath =
    product?.collection === "hoodies" ? "/hoodies" : "/t-shirts";

  // IMAGE ZOOM KEYBOARD CONTROLS
  useEffect(() => {
    if (!zoomOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setZoomOpen(false);
        setZoomLevel(1);
      }

      if (event.key === "+" || event.key === "=") {
        setZoomLevel((level) => Math.min(level + 0.25, 3));
      }

      if (event.key === "-") {
        setZoomLevel((level) => Math.max(level - 0.25, 1));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [zoomOpen]);

  // SIZE GUIDE KEYBOARD CONTROLS
  useEffect(() => {
    if (!sizeGuideOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSizeGuideOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sizeGuideOpen]);

  // SIMULATED LIVE VIEWER COUNT
  useEffect(() => {
    const updateViewerCount = () => {
      setViewerCount(Math.floor(Math.random() * 23) + 8);
    };

    updateViewerCount();

    const interval = setInterval(updateViewerCount, 10000);

    return () => clearInterval(interval);
  }, []);

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F5EFE7] text-[#4A100E]">
        <h1 className="mb-5 text-4xl">Product not found.</h1>
        <Link href="/t-shirts" className="underline">
          Back to collection
        </Link>
      </main>
    );
  }

  function openZoom() {
    setZoomLevel(1);
    setZoomOpen(true);
  }

  function closeZoom() {
    setZoomOpen(false);
    setZoomLevel(1);
  }

  function addToCart() {
    const existingBag = JSON.parse(
      localStorage.getItem("void-theory-cart") || "[]"
    );

    const existingItem = existingBag.find(
      (item) => item.id === id && item.size === selectedSize
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      existingBag.push({
        id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        quantity,
      });
    }

    localStorage.setItem(
      "void-theory-cart",
      JSON.stringify(existingBag)
    );

    window.dispatchEvent(new Event("cart-updated"));

    setMessage("Added to your cart");
    setTimeout(() => setMessage(""), 2500);
  }

  function addToWishlist() {
    const existingWishlist = JSON.parse(
      localStorage.getItem("void-theory-wishlist") || "[]"
    );

    const alreadySaved = existingWishlist.find(
      (item) => item.id === id
    );

    if (alreadySaved) {
      setMessage("Already in your wishlist");
    } else {
      existingWishlist.push({
        id,
        name: product.name,
        price: product.price,
        image: product.images[0],
      });

      localStorage.setItem(
        "void-theory-wishlist",
        JSON.stringify(existingWishlist)
      );

      setMessage("Added to your wishlist");
    }

    setTimeout(() => setMessage(""), 2500);
  }

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <div className="mx-auto max-w-[1450px] px-6 py-8 md:px-12 lg:px-16">

        {/* BACK BUTTON */}

        <div className="mb-6">
          <BackButton href={collectionPath} />
        </div>

        {/* BREADCRUMBS */}

        <div className="mb-10 text-xs tracking-widest text-[#98766A]">
          <Link href="/">HOME</Link>
          <span className="mx-3">/</span>
          <Link href={collectionPath}>
            {product.collection.toUpperCase()}
          </Link>
          <span className="mx-3">/</span>
          {product.name.toUpperCase()}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

          {/* PRODUCT GALLERY */}

          <section>
            <div className="group relative aspect-[4/5] overflow-hidden bg-[#E9DED2]">
              <button
                type="button"
                onClick={openZoom}
                aria-label="Zoom product image"
                className="h-full w-full cursor-zoom-in"
              >
                <img
                  src={product.images[selectedImage]}
                  alt={`${product.name} view ${selectedImage + 1}`}
                  className="h-full w-full object-cover transition duration-500"
                />
              </button>

              <button
                type="button"
                onClick={openZoom}
                aria-label="Open image zoom"
                className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#F5EFE7] px-4 py-3 text-[10px] tracking-widest opacity-100 transition hover:bg-[#4A100E] hover:text-white md:opacity-0 md:group-hover:opacity-100"
              >
                <ZoomIn size={15} />
                ZOOM IMAGE
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View image ${index + 1}`}
                  className={`aspect-square overflow-hidden border ${
                    selectedImage === index
                      ? "border-[#4A100E]"
                      : "border-transparent"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </button>
              ))}
            </div>

            <p className="mt-3 text-center text-[10px] tracking-widest text-[#98766A]">
              CLICK IMAGE TO ZOOM
            </p>
          </section>

          {/* PRODUCT INFORMATION */}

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

            <ProductRating productId={id} />

            {/* SIMULATED VIEWER COUNT */}

            <div className="mt-4 flex items-center gap-2 text-sm text-[#79564D]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600"></span>
              </span>

              <span>
                <strong className="font-semibold text-[#4A100E]">
                  {viewerCount} people
                </strong>{" "}
                are viewing this product
              </span>
            </div>

            <div className="my-8 border-t border-[#DCCFC2]" />

            {/* COLOR */}

            <div className="mb-8">
              <div className="mb-4 flex justify-between text-xs tracking-widest">
                <span>COLOR</span>
                <span>{product.color}</span>
              </div>

              <div
                className={`h-8 w-8 rounded-full border border-[#98766A] ring-2 ring-[#F5EFE7] ring-offset-2 ring-offset-[#4A100E] ${
                  id === "memories"
                    ? "bg-[#164A35]"
                    : id === "grey-fleece"
                    ? "bg-gradient-to-br from-gray-400 to-black"
                    : "bg-black"
                }`}
              />
            </div>

            {/* SIZE SELECTION */}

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
                {["S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-14 w-14 border text-sm transition ${
                      selectedSize === size
                        ? "border-[#4A100E] bg-[#4A100E] text-[#F5EFE7]"
                        : "border-[#DCCFC2] hover:border-[#4A100E]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* QUANTITY */}

            <div className="mb-8">
              <p className="mb-4 text-xs tracking-widest">QUANTITY</p>

              <div className="flex h-12 w-36 items-center justify-between border border-[#DCCFC2] px-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-xl"
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* ADD TO CART */}

            <button
              onClick={addToCart}
              className="w-full bg-[#4A100E] py-5 text-xs tracking-[0.2em] text-white transition duration-300 hover:bg-[#67231E] active:scale-[0.98]"
            >
              ADD TO CART — Rs.{" "}
              {(product.price * quantity).toLocaleString("en-PK")}
            </button>

            {/* ADD TO WISHLIST */}

            <button
              onClick={addToWishlist}
              className="mt-3 w-full border border-[#4A100E] py-5 text-xs tracking-[0.2em] text-[#4A100E] transition duration-300 hover:bg-[#4A100E] hover:text-white"
            >
              ♡ ADD TO WISHLIST
            </button>

            {message && (
              <div className="mt-4 border border-[#DCCFC2] bg-[#E9DED2] p-4 text-center text-sm animate-pulse">
                ✓ {message}
              </div>
            )}

            <div className="my-8 border-t border-[#DCCFC2]" />

            <div className="space-y-4 text-sm text-[#79564D]">
              <p>✓ Cash on Delivery</p>
              <p>✓ Made in Pakistan</p>
              <p>✓ Size and stock details to be confirmed</p>
            </div>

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
                Cash on Delivery is available. Delivery and return
                details will be confirmed before launch.
              </p>
            </details>
          </section>
        </div>
      </div>

      {/* IMAGE ZOOM MODAL */}

      {zoomOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-8"
          onClick={closeZoom}
        >
          <div
            className="absolute right-4 top-4 z-10 flex items-center gap-2 md:right-8 md:top-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setZoomLevel((level) => Math.max(level - 0.25, 1))
              }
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
              onClick={() =>
                setZoomLevel((level) => Math.min(level + 0.25, 3))
              }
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
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={product.images[selectedImage]}
              alt={`${product.name} enlarged`}
              onDoubleClick={() =>
                setZoomLevel((level) => (level === 1 ? 2 : 1))
              }
              style={{
                transform: `scale(${zoomLevel})`,
                transition: "transform 300ms ease",
              }}
              className="max-h-[85vh] max-w-full cursor-zoom-in object-contain"
            />
          </div>

          <p className="absolute bottom-5 left-0 right-0 text-center text-[10px] tracking-widest text-white/70">
            {Math.round(zoomLevel * 100)}% ZOOM · PRESS ESC TO CLOSE
          </p>
        </div>
      )}

      {/* T-SHIRT SIZE GUIDE MODAL */}

      {sizeGuideOpen && product.collection === "t-shirts" && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setSizeGuideOpen(false)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-auto bg-[#F5EFE7] p-3"
            onClick={(event) => event.stopPropagation()}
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

      {/* PRODUCT REVIEWS */}

      <div className="mx-auto max-w-[1450px] px-6 md:px-12 lg:px-16">
        <ProductReviews productId={id} />
      </div>
    </main>
  );
}