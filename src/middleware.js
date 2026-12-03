import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

/**
 * Admin security middleware.
 *
 * Public entry:  /backstage/entry  → rewrites internally to /admin/login
 * Direct access: /admin/login      → 404 (not discoverable)
 * All /admin/*:  require valid session + email whitelist
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Block direct URL access to /admin/login — return 404.
  // /backstage/entry is the only way in (handled via beforeFiles rewrite in next.config.mjs
  // which runs before middleware, so middleware sees /backstage/entry, not /admin/login).
  if (pathname === "/admin/login") {
    return new Response("Not Found", { status: 404 });
  }

  // All other /admin/* routes require auth
  const accessToken = request.cookies.get("sb-access-token")?.value;

  if (!accessToken) {
    const loginUrl = new URL("/backstage/entry", request.url);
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
    const loginUrl = new URL("/backstage/entry", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "admin@voidtheory.com")
    .split(",")
    .map((e) => e.trim().toLowerCase());

  if (!ADMIN_EMAILS.includes(user.email?.toLowerCase())) {
    return NextResponse.redirect(new URL("/backstage/entry", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
