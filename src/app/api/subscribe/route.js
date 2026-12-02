import { supabaseAdmin } from "@/lib/supabaseAdmin";

/**
 * POST /api/subscribe
 * Saves an email to the subscribers table for newsletter.
 * Body: { email: string }
 */
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const { error } = await supabaseAdmin
    .from("subscribers")
    .insert({ email, source: "footer" });

  if (error) {
    // Duplicate email — treat as success (don't expose whether email exists)
    if (error.code === "23505") {
      return Response.json({ success: true });
    }
    console.error("Subscribe error:", error.message);
    return Response.json({ error: "Failed to subscribe. Please try again." }, { status: 500 });
  }

  return Response.json({ success: true });
}
