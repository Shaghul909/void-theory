import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

async function getAuthenticatedUser() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("sb-access-token")?.value;
  if (!accessToken) return null;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { global: { headers: { Authorization: `Bearer ${accessToken}` } }, auth: { autoRefreshToken: false, persistSession: false } }
  );

  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  if (error || !user) return null;
  return user;
}

export async function PATCH(request, { params }) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, description, price, isActive, images, stock } = body;

  if (!name?.trim()) {
    return Response.json({ error: "Name is required." }, { status: 400 });
  }

  if (!price || price < 1) {
    return Response.json({ error: "Price must be greater than 0." }, { status: 400 });
  }

  // Update product
  const updatePayload = {
    name: name.trim(),
    description: description?.trim() || null,
    price,
    is_active: isActive,
  };

  // Only update images if provided
  if (Array.isArray(images) && images.length > 0) {
    updatePayload.images = images;
  }

  const { error: productError } = await supabaseAdmin
    .from("products")
    .update(updatePayload)
    .eq("id", id);

  if (productError) {
    console.error("Error updating product:", productError.message);
    return Response.json({ error: "Failed to update product." }, { status: 500 });
  }

  // Update stock for each size
  if (stock && typeof stock === "object") {
    const SIZES = ["S", "M", "L", "XL"];

    for (const size of SIZES) {
      const quantity = Math.max(0, parseInt(stock[size]) || 0);

      const { error: stockError } = await supabaseAdmin
        .from("stock")
        .update({ quantity })
        .eq("product_id", id)
        .eq("size", size);

      if (stockError) {
        console.error(`Error updating stock for size ${size}:`, stockError.message);
      }
    }
  }

  return Response.json({ success: true });
}
