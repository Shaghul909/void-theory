import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

/**
 * Middleware — runs on every request matching the config below.
 * Protects all /admin/* routes except /admin/login.
 * If the user is not authenticated, redirects to /admin/login.
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;

  // Allow /admin/login through without auth check
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Read the Supabase session token from cookies
  const accessToken = request.cookies.get("sb-access-token")?.value;
  const refreshToken = request.cookies.get("sb-refresh-token")?.value;

  // If no token at all, redirect to login immediately
  if (!accessToken) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Verify the token is valid by creating a Supabase client and checking the user
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      global: {
        headers: { Authorization: `Bearer ${accessToken}` },
      },
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );

  const { data: { user }, error } = await supabase.auth.getUser(accessToken);

  if (error || !user) {
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
