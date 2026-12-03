import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

/**
 * DELETE /api/admin/reviews/[id]
 * Admin-only. Verifies the session cookie before deleting.
 */
export async function DELETE(request, { params }) {
  const { id } = await params;

  // Verify admin session
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("sb-access-token")?.value;

  if (!accessToken) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const authClient = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
      auth: { autoRefreshToken: false, persistSession: false },
    }
  );

  const { data: { user }, error: authError } = await authClient.auth.getUser(accessToken);

  if (authError || !user) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "admin@voidtheory.com")
    .split(",")
    .map((e) => e.trim().toLowerCase());

  if (!ADMIN_EMAILS.includes(user.email?.toLowerCase())) {
    return Response.json({ error: "Forbidden." }, { status: 403 });
  }

  // Delete using admin client (bypasses RLS)
  const { error } = await supabaseAdmin
    .from("reviews")
    .delete()
    .eq("id", id);

  if (error) {
    return Response.json({ error: "Failed to delete review." }, { status: 500 });
  }

  return Response.json({ success: true });
}
