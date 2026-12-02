import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { sendOrderStatusUpdate } from "@/lib/email";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

const VALID_STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

async function getAuthenticatedUser() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("sb-access-token")?.value;
  if (!accessToken) return null;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
      auth: { autoRefreshToken: false, persistSession: false },
    }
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

  const { status } = body;

  if (!VALID_STATUSES.includes(status)) {
    return Response.json({ error: "Invalid status value." }, { status: 400 });
  }

  // Update the status
  const { error } = await supabaseAdmin
    .from("orders")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Error updating order status:", error.message);
    return Response.json(
      { error: "Failed to update order status." },
      { status: 500 }
    );
  }

  // Fetch the full order + items so we can include them in the email
  const { data: order } = await supabaseAdmin
    .from("orders")
    .select(`
      order_number,
      customer_name,
      customer_email,
      total,
      subtotal,
      shipping,
      order_items (
        product_name,
        size,
        quantity,
        unit_price
      )
    `)
    .eq("id", id)
    .single();

  if (order) {
    sendOrderStatusUpdate(order, status).catch((err) =>
      console.error("Status email failed:", err)
    );
  }

  return Response.json({ success: true });
}
