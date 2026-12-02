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

export async function POST(request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, slug, description, price, collection, category, color, images, stock } = body;

  if (!name?.trim()) return Response.json({ error: "Name is required." }, { status: 400 });
  if (!slug?.trim() || !/^[a-z0-9-]+$/.test(slug)) {
    return Response.json({ error: "Invalid slug." }, { status: 400 });
  }
  if (!price || price < 1) return Response.json({ error: "Invalid price." }, { status: 400 });
  if (!["t-shirts", "hoodies"].includes(collection)) {
    return Response.json({ error: "Invalid collection." }, { status: 400 });
  }
  if (!Array.isArray(images) || images.length === 0) {
    return Response.json({ error: "At least one image is required." }, { status: 400 });
  }

  // Insert product
  const { data: newProduct, error: productError } = await supabaseAdmin
    .from("products")
    .insert({
      name: name.trim(),
      slug: slug.trim(),
      description: description?.trim() || null,
      price,
      collection,
      category: category?.trim() || collection.toUpperCase(),
      color: color?.trim() || null,
      images,
      is_active: true,
    })
    .select("id")
    .single();

  if (productError) {
    console.error("Error creating product:", productError.message);
    if (productError.code === "23505") {
      return Response.json(
        { error: "A product with this slug already exists." },
        { status: 400 }
      );
    }
    return Response.json({ error: "Failed to create product." }, { status: 500 });
  }

  // Insert stock rows
  const SIZES = ["S", "M", "L", "XL"];
  const stockRows = SIZES.map((size) => ({
    product_id: newProduct.id,
    size,
    quantity: Math.max(0, parseInt(stock?.[size]) || 0),
  }));

  const { error: stockError } = await supabaseAdmin
    .from("stock")
    .insert(stockRows);

  if (stockError) {
    console.error("Error creating stock:", stockError.message);
  }

  return Response.json({ success: true, id: newProduct.id });
}
