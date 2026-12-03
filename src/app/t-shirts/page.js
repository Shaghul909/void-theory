import Link from "next/link";
import BackButton from "@/components/BackButton";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import WishlistButton from "@/components/WishlistButton";

export const revalidate = 60;

export const metadata = {
  title: "T-Shirts — The Urdu Series",
  description:
    "Shop VOID THEORY T-shirts. Urdu-inspired graphic tees from The Urdu Series — stories, culture and expression made in Pakistan.",
  openGraph: {
    title: "T-Shirts — The Urdu Series | VOID THEORY",
    description: "Urdu-inspired graphic tees made in Pakistan.",
    images: [{ url: "/images/t shirt section landscape.png", width: 1440, height: 420 }],
  },
};

async function getTshirts() {
  const { data, error} = await supabaseAdmin
    .from("products")
    .select("id, slug, name, price, category, images")
    .eq("collection", "t-shirts")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch t-shirts:", error.message);
    return [];
  }

  return data;
}

export default async function TshirtsPage() {
  const products = await getTshirts();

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
          src="/images/t shirt section landscape.png"
          alt="VOID THEORY T-shirts collection"
          style={{
            position: "absolute", inset: 0,
            width: "100%", height: "100%",
            objectFit: "cover", objectPosition: "center center",
          }}
        />
        {/* gradient so text is readable */}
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
            T-shirts<span style={{ color: "var(--gold)" }}>.</span>
          </h1>
          <p style={{ fontSize: "13px", lineHeight: 1.8, color: "rgba(251,248,243,0.65)", maxWidth: "380px" }}>
            Stories, culture and expression. Explore our latest graphic
            T-shirts from The Urdu Series.
          </p>
        </div>
      </section>

      {/* ── TOOLBAR ── */}
      <div className="collection-toolbar">
        <p className="collection-count">{products.length} PRODUCTS</p>
        <p className="collection-count">THE URDU SERIES</p>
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
                    alt={`${product.name} — VOID THEORY T-shirt`}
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
                      {product.category || "THE URDU SERIES"}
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
