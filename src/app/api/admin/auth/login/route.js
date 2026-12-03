import { createClient } from "@supabase/supabase-js";
import { checkRateLimit, recordFailedAttempt, clearAttempts } from "@/lib/rateLimit";

/**
 * POST /api/admin/auth/login
 *
 * Accepts { email, password } in JSON body.
 * - Rate limited: blocks after 5 failed attempts for 30 minutes
 * - On success, sets HttpOnly cookies for the session tokens.
 * - HttpOnly = JavaScript cannot read these cookies.
 * - This prevents XSS attacks from stealing session tokens.
 */
export async function POST(request) {
  // Get client IP for rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  // Check rate limit before even reading the body
  const rateCheck = checkRateLimit(ip);
  if (!rateCheck.allowed) {
    return Response.json({ error: rateCheck.error }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { email, password } = body;

  if (!email || !password) {
    return Response.json(
      { error: "Email and password are required." },
      { status: 400 }
    );
  }

  // ── ADMIN WHITELIST ──────────────────────────────────────
  // Only explicitly listed admin emails can access the panel.
  // This prevents any customer account from logging into admin.
  const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || "admin@voidtheory.com")
    .split(",")
    .map((e) => e.trim().toLowerCase());

  if (!ADMIN_EMAILS.includes(email.trim().toLowerCase())) {
    recordFailedAttempt(ip);
    return Response.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  // Use the publishable key to authenticate — this is correct for auth operations
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error || !data.session) {
    // Record failed attempt for rate limiting
    recordFailedAttempt(ip);
    // Generic message — don't reveal whether the email exists
    return Response.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  // Successful login — clear any previous failed attempts
  clearAttempts(ip);

  const { access_token, refresh_token, expires_in } = data.session;

  const response = Response.json({ success: true });

  // Set HttpOnly cookies — JavaScript cannot access these
  // Secure flag will be enforced in production by HTTPS
  const isProduction = process.env.NODE_ENV === "production";
  const cookieOptions = [
    `Path=/`,
    `SameSite=Lax`,
    isProduction ? "Secure" : "",
  ]
    .filter(Boolean)
    .join("; ");

  response.headers.append(
    "Set-Cookie",
    `sb-access-token=${access_token}; HttpOnly; Max-Age=${expires_in}; ${cookieOptions}`
  );

  response.headers.append(
    "Set-Cookie",
    `sb-refresh-token=${refresh_token}; HttpOnly; Max-Age=604800; ${cookieOptions}`
  );

  return response;
}
