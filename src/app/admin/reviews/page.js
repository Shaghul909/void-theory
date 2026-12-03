import { supabaseAdmin } from "@/lib/supabaseAdmin";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminReviewsClient from "./AdminReviewsClient";

export const dynamic = "force-dynamic";

async function getReviews() {
  const { data, error } = await supabaseAdmin
    .from("reviews")
    .select("id, name, rating, text, created_at, product_id, products(name, slug)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching reviews:", error.message);
    return [];
  }

  return data || [];
}

export default async function AdminReviewsPage() {
  const reviews = await getReviews();

  return (
    <div className="flex min-h-screen bg-[#0F0F0F]">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto px-8 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Reviews</h1>
            <p className="mt-1 text-sm text-[#666]">{reviews.length} total reviews</p>
          </div>
        </div>
        <AdminReviewsClient reviews={reviews} />
      </main>
    </div>
  );
}
