import { notFound } from "next/navigation";
import { Suspense } from "react";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import ProductDetails from "./ProductDetails";

export const revalidate = 60;

export async function generateStaticParams() {
  const { data } = await supabaseAdmin
    .from("products")
    .select("slug")
    .eq("is_active", true);

  return (data || []).map((product) => ({ id: product.slug }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const { data: product } = await supabaseAdmin
    .from("products")
    .select("name, description, price, images, collection")
    .eq("slug", id)
    .eq("is_active", true)
    .single();

  if (!product) {
    return { title: "Product Not Found" };
  }

  const title = `${product.name} | VOID THEORY`;
  const description =
    product.description ||
    `Shop ${product.name} from VOID THEORY — premium Urdu-inspired streetwear made in Pakistan. Rs. ${product.price?.toLocaleString("en-PK")}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: product.images?.[0]
        ? [{ url: product.images[0], width: 800, height: 1000, alt: product.name }]
        : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.images?.[0] ? [product.images[0]] : [],
    },
  };
}

async function getProduct(slug) {
  const { data: product, error } = await supabaseAdmin
    .from("products")
    .select("id, slug, name, description, price, category, collection, color, images")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !product) return null;

  const { data: stockData } = await supabaseAdmin
    .from("stock")
    .select("size, quantity")
    .eq("product_id", product.id);

  const stockMap = {};
  (stockData || []).forEach(({ size, quantity }) => {
    stockMap[size] = quantity;
  });

  return { product, stockMap };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const result = await getProduct(id);

  if (!result) notFound();

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F5EFE7]" />}>
      <ProductDetails product={result.product} stockMap={result.stockMap} />
    </Suspense>
  );
}
