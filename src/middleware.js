import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

/**
 * Middleware — protects all /admin/* routes except /admin/login.
 * Verifies the token AND that the user's email is in the ADMIN_EMAILS whitelist.
 * This prevents any customer account from accessing the admin panel.
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get("sb-access-token")?.value;

  if (!accessToken) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      global: { headers: { Authorization: `Bearer ${accessToken}` } },
      auth: { autoRefreshToken: false, persistSession: false },
    }
  );

  const { data: { user }, error } = await supabase.auth.getUser(accessToken);

  if (error || !user) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Check email is in the admin whitelist
  const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "admin@voidtheory.com")
    .split(",")
    .map((e) => e.trim().toLowerCase());

  if (!ADMIN_EMAILS.includes(user.email?.toLowerCase())) {
    // Valid Supabase user but NOT an admin — reject
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
