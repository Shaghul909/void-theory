import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

async function getUser() {
  const cookieStore = await cookies();
  // For customer auth we read the Supabase session cookie set by the JS client
  // The cookie name varies — we check the Authorization header or use getUser
  const allCookies = cookieStore.getAll();

  // Find the Supabase auth token cookie (sb-*-auth-token pattern)
  const authCookie = allCookies.find(
    (c) => c.name.includes("auth-token") || c.name.includes("access-token")
  );

  if (!authCookie) return null;

  let token = authCookie.value;

  // Supabase stores the session as JSON in some cookie formats
  try {
    const parsed = JSON.parse(token);
    token = parsed.access_token || parsed[0];
  } catch {
    // Not JSON, use as-is
  }

  if (!token) return null;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { autoRefreshToken: false, persistSession: false },
    }
  );

  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) return null;
  return user;
}

export async function GET() {
  const user = await getUser();

  if (!user || !user.email) {
    return Response.json({ orders: [] });
  }

  // Fetch orders by customer email (works for both guest and account orders)
  const { data: orders, error } = await supabaseAdmin
    .from("orders")
    .select(`
      id,
      order_number,
      total,
      status,
      created_at,
      order_items (
        product_name,
        size,
        quantity,
        unit_price
      )
    `)
    .eq("customer_email", user.email)
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) {
    console.error("Error fetching customer orders:", error.message);
    return Response.json({ orders: [] });
  }

  return Response.json({ orders: orders || [] });
}
