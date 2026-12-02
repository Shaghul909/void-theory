import { supabaseAdmin } from "@/lib/supabaseAdmin";

/**
 * GET /api/track-order?order=VT-12345678
 * Public endpoint — returns order status and items by order number.
 * Does NOT expose customer personal details.
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const orderNumber = searchParams.get("order")?.trim().toUpperCase();

  if (!orderNumber) {
    return Response.json({ error: "Order number is required." }, { status: 400 });
  }

  // Validate format — must start with VT-
  if (!/^VT-\d+$/.test(orderNumber)) {
    return Response.json({ order: null }, { status: 404 });
  }

  const { data: order, error } = await supabaseAdmin
    .from("orders")
    .select(`
      order_number,
      status,
      total,
      created_at,
      order_items (
        product_name,
        size,
        quantity,
        unit_price
      )
    `)
    .eq("order_number", orderNumber)
    .single();

  if (error || !order) {
    return Response.json({ order: null }, { status: 404 });
  }

  return Response.json({ order });
}
