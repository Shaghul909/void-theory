import { notFound } from "next/navigation";
import { Suspense } from "react";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import ProductDetails from "./ProductDetails";

export const revalidate = 60;

// Tell Next.js which product slugs exist so it can pre-render them
export async function generateStaticParams() {
  const { data } = await supabaseAdmin
    .from("products")
    .select("slug")
    .eq("is_active", true);

  return (data || []).map((product) => ({ id: product.slug }));
}

async function getProduct(slug) {
  // Fetch product and its stock in parallel
  const [productResult, stockResult] = await Promise.all([
    supabaseAdmin
      .from("products")
      .select("id, slug, name, description, price, category, collection, color, images")
      .eq("slug", slug)
      .eq("is_active", true)
      .single(),

    supabaseAdmin
      .from("stock")
      .select("size, quantity")
      .eq("product_id",
        // We need the product id — do it via a subquery approach:
        // First get the product id by joining. Supabase supports this natively.
        // We use a separate call and merge below.
        // Placeholder — will be replaced after we get product id.
        "placeholder"
      ),
  ]);

  // If product not found or error, return null
  if (productResult.error || !productResult.data) {
    return null;
  }

  const product = productResult.data;

  // Now fetch stock using the real product id
  const { data: stockData } = await supabaseAdmin
    .from("stock")
    .select("size, quantity")
    .eq("product_id", product.id);

  // Build a size → quantity map for easy lookup
  const stockMap = {};
  (stockData || []).forEach(({ size, quantity }) => {
    stockMap[size] = quantity;
  });

  return { product, stockMap };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const result = await getProduct(id);

  if (!result) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5EFE7]" />}>
      <ProductDetails
        product={result.product}
        stockMap={result.stockMap}
      />
    </Suspense>
  );
}
