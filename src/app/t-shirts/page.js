import Link from "next/link";
import BackButton from "@/components/BackButton";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const revalidate = 60; // Re-fetch from DB at most every 60 seconds

async function getTshirts() {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("id, slug, name, price, category, images")
    .eq("collection", "t-shirts")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch t-shirts:", error.message);
    return [];
  }

  return data;
}

export default async function TshirtsPage() {
  const products = await getTshirts();

  return (
    <main className="min-h-screen bg-[#F5EFE7] text-[#4A100E]">
      <section className="mx-auto max-w-[1450px] px-6 py-12 md:px-12 lg:px-16">

        {/* BACK BUTTON */}
        <div className="mb-8">
          <BackButton href="/" />
        </div>

        {/* COLLECTION HEADING */}
        <div className="mb-12">
          <p className="mb-4 text-xs tracking-[0.3em] text-[#98766A]">
            VOID THEORY / COLLECTION
          </p>

          <h1 className="text-5xl md:text-7xl">
            T-shirts<span className="text-[#A98270]">.</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#79564D]">
            Stories, culture and expression. Explore our latest graphic
            T-shirts from The Urdu Series.
          </p>
        </div>

        {/* PRODUCT COUNT */}
        <div className="mb-8 flex items-center justify-between border-b border-[#DCCFC2] pb-4">
          <p className="text-xs tracking-widest">
            {products.length} PRODUCTS
          </p>

          <p className="text-xs tracking-widest">
            THE URDU SERIES
          </p>
        </div>

        {/* PRODUCT GRID */}
        {products.length === 0 ? (
          <p className="py-20 text-center text-sm text-[#79564D]">
            No products available right now. Check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                href={`/product/${product.slug}`}
                key={product.slug}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-[#E9DED2]">
                  <img
                    src={product.images[0]}
                    alt={`${product.name} — back view`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute bottom-4 left-4 bg-[#F5EFE7] px-4 py-2 text-[10px] tracking-widest">
                    VIEW PRODUCT →
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-2 text-[10px] tracking-[0.2em] text-[#98766A]">
                      {product.category}
                    </p>

                    <h2 className="text-base">
                      {product.name}
                    </h2>
                  </div>

                  <p className="whitespace-nowrap text-sm">
                    Rs. {product.price.toLocaleString("en-PK")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

      </section>
    </main>
  );
}
