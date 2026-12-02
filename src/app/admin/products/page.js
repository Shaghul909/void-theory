import { supabaseAdmin } from "@/lib/supabaseAdmin";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Link from "next/link";

export const dynamic = "force-dynamic";

async function getProducts() {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select(`
      id, slug, name, price, collection, is_active,
      stock (size, quantity)
    `)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Error fetching products:", error.message);
    return [];
  }

  return data;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="flex min-h-screen bg-[#0F0F0F]">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto px-8 py-8">

        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Products</h1>
            <p className="mt-1 text-sm text-[#666]">
              {products.length} products total
            </p>
          </div>

          <Link
            href="/admin/products/new"
            className="rounded-lg bg-[#D9B99A] px-5 py-2.5 text-sm font-semibold text-[#0F0F0F] transition hover:bg-[#c9a98a]"
          >
            + Add product
          </Link>
        </div>

        {/* Products table */}
        <div className="overflow-hidden rounded-xl border border-[#1f1f1f]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#1f1f1f] bg-[#141414]">
                <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                  PRODUCT
                </th>
                <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                  PRICE
                </th>
                <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                  STOCK (S / M / L / XL)
                </th>
                <th className="px-5 py-4 text-left text-xs font-medium tracking-widest text-[#555]">
                  STATUS
                </th>
                <th className="px-5 py-4" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1a1a1a]">
              {products.map((product) => {
                const stockMap = {};
                (product.stock || []).forEach(({ size, quantity }) => {
                  stockMap[size] = quantity;
                });

                const totalStock = Object.values(stockMap).reduce(
                  (sum, q) => sum + q,
                  0
                );

                return (
                  <tr key={product.id} className="bg-[#111] transition hover:bg-[#161616]">
                    <td className="px-5 py-4">
                      <p className="font-medium">{product.name}</p>
                      <p className="mt-1 text-xs capitalize text-[#555]">
                        {product.collection}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-medium">
                      Rs. {product.price.toLocaleString("en-PK")}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {["S", "M", "L", "XL"].map((size) => {
                          const qty = stockMap[size] ?? 0;
                          return (
                            <div key={size} className="text-center">
                              <p className="text-[9px] text-[#555]">{size}</p>
                              <p
                                className={`text-sm font-semibold ${
                                  qty === 0 ? "text-red-500" : qty <= 3 ? "text-yellow-400" : "text-white"
                                }`}
                              >
                                {qty}
                              </p>
                            </div>
                          );
                        })}
                        <span className="ml-2 text-xs text-[#555]">
                          ({totalStock} total)
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wider ${
                          product.is_active
                            ? "border-green-800 bg-green-900/40 text-green-400"
                            : "border-[#2a2a2a] bg-[#1a1a1a] text-[#666]"
                        }`}
                      >
                        {product.is_active ? "ACTIVE" : "INACTIVE"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="rounded-lg border border-[#2a2a2a] px-3 py-1.5 text-xs text-[#888] transition hover:border-[#D9B99A] hover:text-white"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

      </main>
    </div>
  );
}
