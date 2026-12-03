import { supabaseAdmin } from "@/lib/supabaseAdmin";

const BASE_URL = "https://shopvoidtheory.com";

export default async function sitemap() {
  // Static pages
  const staticPages = [
    { url: BASE_URL, priority: 1.0, changeFrequency: "weekly" },
    { url: `${BASE_URL}/t-shirts`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE_URL}/hoodies`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${BASE_URL}/about`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${BASE_URL}/contact`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${BASE_URL}/search`, priority: 0.5, changeFrequency: "weekly" },
    { url: `${BASE_URL}/returns-and-refunds`, priority: 0.5, changeFrequency: "monthly" },
    { url: `${BASE_URL}/privacy-policy`, priority: 0.4, changeFrequency: "monthly" },
  ].map((page) => ({
    ...page,
    lastModified: new Date(),
  }));

  // Dynamic product pages
  let productPages = [];
  try {
    const { data } = await supabaseAdmin
      .from("products")
      .select("slug, updated_at")
      .eq("is_active", true);

    if (data) {
      productPages = data.map((p) => ({
        url: `${BASE_URL}/product/${p.slug}`,
        lastModified: new Date(p.updated_at),
        changeFrequency: "weekly",
        priority: 0.85,
      }));
    }
  } catch {
    // fail silently — sitemap still generates for static pages
  }

  return [...staticPages, ...productPages];
}
