
"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

const products = {
  khuwaaish: {
    name: "Khuwaaish Graphic Tee",
    price: 2490,
    category: "THE URDU SERIES",
    color: "Washed Black",
    images: [
      "/images/khuwaaish-product.jpeg",
      "/images/khuwaaish-model.jpeg",
      "/images/khuwaaish-detail.jpeg",
    ],
    description:
      "A statement piece inspired by Urdu expression, culture and identity. Designed to carry meaning beyond the ordinary.",
  },

  sabr: {
    name: "Sabr Graphic Tee",
    price: 2490,
    category: "THE URDU SERIES",
    color: "Black",
    images: [
      "/images/sabr-product.jpeg",
      "/images/sabr-lifestyle.jpeg",
      "/images/sabr-detail.jpeg",
    ],
    description:
      "A graphic T-shirt inspired by patience, expression and the beauty of Urdu culture.",
  },
};

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();

  const product = products[params.id];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F5EFE7] flex flex-col items-center justify-center text-[#4A100E]">
        <h1 className="text-4xl mb-5">Product not found.</h1>
        <Link href="/t-shirts" className="underline">
          Back to T-shirts
        </Link>
      </main>
    );
  }

  function addToBag() {
    const existingBag = JSON.parse(
      localStorage.getItem("void-theory-bag") || "[]"
    );

    const existingItem = existingBag.find(
      (item) =>
        item.id === params.id && item.size === selectedSize
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      existingBag.push({
        id: params.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        quantity,
      });
    }

    localStorage.setItem(
      "void-theory-bag",
      JSON.stringify(existingBag)
    );

    window.dispatchEvent(new Event("cart-updated"));

    setMessage("Added to your bag");

    setTimeout(() => setMessage(""), 2500);
  }

function addToWishlist() {
  const existingWishlist = JSON.parse(
    localStorage.getItem("void-theory-wishlist") || "[]"
  );

  const alreadySaved = existingWishlist.find(
    (item) => item.id === params.id
  );

  if (alreadySaved) {
    setMessage("Already in your wishlist");
  } else {
    existingWishlist.push({
      id: params.id,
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

        <div className="mb-10 text-xs tracking-widest text-[#98766A]">
          <Link href="/">HOME</Link>
          <span className="mx-3">/</span>
          <Link href="/t-shirts">T-SHIRTS</Link>
          <span className="mx-3">/</span>
          {product.name.toUpperCase()}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

          {/* PRODUCT GALLERY */}

          <section>
            <div className="aspect-[4/5] overflow-hidden bg-[#E9DED2]">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="h-full w-full object-cover transition duration-500"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setSelectedImage(index)}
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

            <div className="my-8 border-t border-[#DCCFC2]" />

            <div className="mb-8">
              <div className="mb-4 flex justify-between text-xs tracking-widest">
                <span>COLOR</span>
                <span>{product.color}</span>
              </div>

              <div className="h-8 w-8 rounded-full border border-[#98766A] bg-black ring-2 ring-[#F5EFE7] ring-offset-2 ring-offset-[#4A100E]" />
            </div>

            {/* SIZE SELECTION */}

            <div className="mb-8">
              <div className="mb-4 flex justify-between text-xs tracking-widest">
                <span>SELECT SIZE</span>
                <button className="underline">
                  SIZE GUIDE +
                </button>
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
              <p className="mb-4 text-xs tracking-widest">
                QUANTITY
              </p>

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

            {/* ADD TO BAG */}

            <button
              onClick={addToBag}
              className="w-full bg-[#4A100E] py-5 text-xs tracking-[0.2em] text-white transition duration-300 hover:bg-[#67231E] active:scale-[0.98]"
            >
              ADD TO BAG — Rs. {(product.price * quantity).toLocaleString("en-PK")}
            </button>

<button
  onClick={addToWishlist}
  className="w-full mt-3 border border-[#4A100E] py-5 text-xs tracking-[0.2em] text-[#4A100E] hover:bg-[#4A100E] hover:text-white transition duration-300"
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
    </main>
  );
}
