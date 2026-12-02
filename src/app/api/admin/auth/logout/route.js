/**
 * POST /api/admin/auth/logout
 * Clears the HttpOnly session cookies.
 */
export async function POST() {
  const response = Response.json({ success: true });

  const clearCookie = (name) =>
    `${name}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax`;

  response.headers.append("Set-Cookie", clearCookie("sb-access-token"));
  response.headers.append("Set-Cookie", clearCookie("sb-refresh-token"));

  return response;
}
