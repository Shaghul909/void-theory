import Link from "next/link";
import BackButton from "@/components/BackButton";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import WishlistButton from "@/components/WishlistButton";

export const revalidate = 60;

export const metadata = {
  title: "Hoodies — Premium Collection",
  description:
    "Shop VOID THEORY hoodies. Premium quality hoodies with Urdu-inspired designs — comfort, creativity and cultural expression made in Pakistan.",
  openGraph: {
    title: "Hoodies — Premium Collection | VOID THEORY",
    description: "Premium hoodies with Urdu-inspired designs made in Pakistan.",
    images: [{ url: "/images/hoodie section lanscape.png", width: 1440, height: 420 }],
  },
};

async function getHoodies() {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("id, slug, name, price, category, images")
    .eq("collection", "hoodies")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch hoodies:", error.message);
    return [];
  }

  return data;
}

export default async function HoodiesPage() {
  const products = await getHoodies();

  return (
    <main className="min-h-screen bg-[var(--cream)] text-[var(--burgundy-dark)]">

      {/* ── COLLECTION HERO — lifestyle photo ── */}
      <section style={{
        position: "relative",
        height: "420px",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
      }}>
        <img
          src="/images/hoodie section lanscape.png"
          alt="VOID THEORY Hoodies collection"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center center",
          }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)",
        }} />

        <div style={{ position: "relative", zIndex: 2, padding: "0 6% 48px", color: "var(--cream)" }}>
          <p style={{ fontSize: "9px", letterSpacing: "0.28em", fontWeight: 500, color: "var(--gold)", marginBottom: "14px" }}>
            VOID THEORY / COLLECTION
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(52px, 8vw, 96px)",
            fontWeight: 400,
            lineHeight: 1,
            margin: "0 0 16px",
          }}>
            Hoodies<span style={{ color: "var(--gold)" }}>.</span>
          </h1>
          <p style={{ fontSize: "13px", lineHeight: 1.8, color: "rgba(251,248,243,0.65)", maxWidth: "380px" }}>
            Comfort, creativity and expression. Explore our latest
            hoodies where warmth meets cultural depth.
          </p>
        </div>
      </section>

      {/* ── TOOLBAR ── */}
      <div className="collection-toolbar">
        <p className="collection-count">{products.length} PRODUCTS</p>
        <p className="collection-count">HOODIE COLLECTION</p>
      </div>

      {/* ═══════════════════════════════════════════════════════
          PRODUCT GRID
      ═══════════════════════════════════════════════════════ */}
      <section style={{ padding: "60px 6%" }}>
        
        {products.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <p style={{ fontSize: "14px", color: "#7A5248", marginBottom: "24px" }}>
              No products available right now. Check back soon for new drops.
            </p>
            <Link href="/" className="btn-primary">
              <span>Return Home</span>
            </Link>
          </div>
        ) : (
          <div className="product-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "32px 24px" }}>
            {products.map((product) => (
              <Link
                href={`/product/${product.slug}`}
                key={product.slug}
                className="product-card"
              >
                <div className="product-image">
                  <img
                    src={product.images[0]}
                    alt={`${product.name} — VOID THEORY hoodie`}
                    className="img-front"
                    loading="lazy"
                  />

                  {product.images[1] && (
                    <img
                      src={product.images[1]}
                      alt={`${product.name} — back view`}
                      className="img-back"
                      loading="lazy"
                    />
                  )}

                  <div className="product-card-cta">QUICK VIEW</div>
                  <WishlistButton product={product} />
                </div>

                <div className="product-info">
                  <div>
                    <p className="product-info-category">
                      {product.category || "VOID THEORY COLLECTION"}
                    </p>
                    <h3 className="product-info-name">{product.name}</h3>
                  </div>
                  <p className="product-info-price">
                    Rs. {product.price.toLocaleString("en-PK")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}

      </section>

    </main>
  );
}
