import { supabaseAdmin } from "@/lib/supabaseAdmin";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { notFound } from "next/navigation";
import ProductEditForm from "./ProductEditForm";

export const dynamic = "force-dynamic";

async function getProduct(id) {
  const [productResult, stockResult] = await Promise.all([
    supabaseAdmin.from("products").select("*").eq("id", id).single(),
    supabaseAdmin.from("stock").select("size, quantity").eq("product_id", id),
  ]);

  if (productResult.error || !productResult.data) return null;

  const stockMap = {};
  (stockResult.data || []).forEach(({ size, quantity }) => {
    stockMap[size] = quantity;
  });

  return { product: productResult.data, stockMap };
}

export default async function EditProductPage({ params }) {
  const { id } = await params;
  const result = await getProduct(id);

  if (!result) notFound();

  return (
    <div className="flex min-h-screen bg-[#0F0F0F]">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto px-8 py-8">
        <ProductEditForm
          product={result.product}
          stockMap={result.stockMap}
        />
      </main>
    </div>
  );
}
