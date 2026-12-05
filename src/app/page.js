import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import NewsletterForm from "@/components/NewsletterForm";
import { ChevronRight } from "lucide-react";
import InteractivePoetry from "@/components/InteractivePoetry";
import WishlistButton from "@/components/WishlistButton";

export const revalidate = 60;

async function getFeaturedProducts() {
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("slug, name, price, collection, images")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch featured products:", error.message);
    return [];
  }

  const tshirt = data.find((p) => p.collection === "t-shirts");
  const hoodie = data.find((p) => p.collection === "hoodies");
  return [tshirt, hoodie].filter(Boolean);
}

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <main className="home-page">

      {/* HERO */}
      <section className="hero-full">
        <img
          src="/images/home page photo.jpg"
          alt="VOID THEORY — The Urdu Series"
          className="hero-full-img"
          loading="eager"
          style={{ objectPosition: "60% center" }}
        />
        <div className="hero-full-overlay" />

        <div className="hero-full-content">
          <p className="hero-eyebrow">THE URDU SERIES · CHAPTER 01</p>

          <h1 className="hero-headline" style={{ color: "var(--cream)" }}>
            Beyond<br />the <em style={{ color: "var(--gold)" }}>ordinary.</em>
          </h1>

          <p className="hero-desc" style={{ color: "rgba(251,248,243,0.75)" }}>
            Stories, culture and expression. Discover clothing that carries meaning.
          </p>

          <span className="hero-urdu">وہ لباس پہنو جو تم ہو</span>

          <div className="hero-cta-group">
            <Link
              href="/t-shirts"
              className="btn-primary"
              style={{ background: "var(--cream)", color: "var(--burgundy-dark)", borderColor: "var(--cream)" }}
            >
              <span>Explore Collection</span>
              <ChevronRight size={14} />
            </Link>
            <Link href="/about" className="btn-ghost" style={{ color: "var(--cream)" }}>
              Our Story
            </Link>
          </div>
          <div className="hero-scroll-indicator" style={{ color: "rgba(251,248,243,0.45)" }}>
            <span>SCROLL TO EXPLORE</span>
            <span className="hero-scroll-line" style={{ background: "rgba(251,248,243,0.4)" }} />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          MARQUEE
      ═══════════════════════════════════════════════════════ */}
      <div className="marquee-wrapper" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <span key={i}>
              <span className="marquee-item">VOID THEORY</span>
              <span className="marquee-item">·</span>
              <span className="marquee-item">THE URDU SERIES</span>
              <span className="marquee-item">·</span>
              <span className="marquee-item">BEYOND THE ORDINARY</span>
              <span className="marquee-item">·</span>
              <span className="marquee-item">MADE IN PAKISTAN</span>
              <span className="marquee-item">·</span>
              <span className="marquee-item">CHAPTER 01</span>
              <span className="marquee-item">·</span>
              <span className="marquee-item urdu">خواہش · صبر · یادیں</span>
              <span className="marquee-item">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          FEATURED COLLECTION
      ═══════════════════════════════════════════════════════ */}
      <section className="collection" id="collection">
        
        <div className="section-heading-row">
          <div>
            <p className="section-label">THE FIRST CHAPTER</p>
            <h2 className="section-title">Featured pieces.</h2>
          </div>

          <Link href="/t-shirts" className="section-link">
            VIEW ALL T-SHIRTS →
          </Link>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <Link
              href={`/product/${product.slug}`}
              className="product-card"
              key={product.slug}
            >
              <div className="product-image">
                {/* Front image */}
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="img-front"
                  loading="lazy"
                />
                {/* Back image */}
                {product.images[1] && (
                  <img
                    src={product.images[1]}
                    alt={`${product.name} back view`}
                    className="img-back"
                    loading="lazy"
                  />
                )}
                <div className="product-card-cta">QUICK VIEW</div>
                <WishlistButton product={product} />
              </div>

              <div className="product-info">
                <div>
                  <p className="product-info-category">THE URDU SERIES</p>
                  <h3 className="product-info-name">{product.name}</h3>
                </div>
                <p className="product-info-price">Rs. {product.price.toLocaleString("en-PK")}</p>
              </div>
            </Link>
          ))}
        </div>

      </section>

      {/* ═══════════════════════════════════════════════════════
          INTERACTIVE URDU POETRY SECTION
      ═══════════════════════════════════════════════════════ */}
      <InteractivePoetry />

      {/* ═══════════════════════════════════════════════════════
          CAMPAIGN SECTION
      ═══════════════════════════════════════════════════════ */}
      <section className="campaign">
        
        <div className="campaign-image-wrap">
          <img
            src="/images/both-products-night.jpeg"
            alt="VOID THEORY campaign photography"
            loading="lazy"
          />
        </div>

        <div className="campaign-text">
          <p className="section-label">MORE THAN CLOTHING</p>
          
          <h2 className="campaign-title">
            Wear your<br />story.
          </h2>

          <p className="campaign-desc">
            Every thread tells a tale. Every design carries meaning. Discover the philosophy behind our collections.
          </p>

          <span className="campaign-urdu">
            کپڑے نہیں، کہانیاں پہنو
          </span>

          <Link href="/about" className="btn-cream">
            <span>Discover Our Story</span>
            <ChevronRight size={14} />
          </Link>
        </div>

      </section>

      {/* ═══════════════════════════════════════════════════════
          NEWSLETTER
      ═══════════════════════════════════════════════════════ */}
      <div className="newsletter-strip">
        
        <p className="newsletter-label">JOIN OUR COMMUNITY</p>

        <h2>Stay ahead of the curve.</h2>

        <p>
          New drops, restocks, exclusive offers and cultural insights delivered straight to your inbox.
        </p>

        <NewsletterForm />

        <p className="newsletter-privacy">
          We respect your privacy. Unsubscribe anytime.
        </p>

      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div style={{ maxWidth: "1450px", margin: "0 auto", padding: "0" }}>

          {/* Main grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
            gap: "48px",
            paddingBottom: "56px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }} className="footer-grid">

            {/* Brand */}
            <div>
              <img
                src="/logo.jpg"
                alt="VOID THEORY"
                style={{
                  width: "110px",
                  height: "110px",
                  objectFit: "cover",
                  borderRadius: "4px",
                  marginBottom: "18px",
                  opacity: 0.9,
                }}
              />
              <p style={{ fontSize: "9px", letterSpacing: "0.22em", color: "var(--gold)", marginBottom: "6px" }}>
                BEYOND THE ORDINARY
              </p>
              <p style={{ fontSize: "9px", letterSpacing: "0.16em", opacity: 0.3, marginBottom: "24px" }}>
                MADE IN PAKISTAN · EST. 2026
              </p>
              <p style={{
                fontFamily: "'Noto Nastaliq Urdu', serif",
                direction: "rtl",
                fontSize: "14px",
                color: "var(--gold)",
                opacity: 0.7,
                lineHeight: 2,
              }}>
                وہ لباس پہنو جو تم ہو
              </p>
            </div>

            {/* Shop */}
            <div>
              <p style={{ fontSize: "9px", letterSpacing: "0.26em", fontWeight: 600, marginBottom: "22px", opacity: 0.45 }}>
                SHOP
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  ["/t-shirts", "T-Shirts"],
                  ["/hoodies", "Hoodies"],
                  ["/about", "Our Story"],
                  ["/track-order", "Track Order"],
                  ["/contact", "Contact"],
                  ["/returns-and-refunds", "Returns & Refunds"],
                  ["/privacy-policy", "Privacy Policy"],
                ].map(([href, label]) => (
                  <Link key={href} href={href} className="footer-link">{label}</Link>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p style={{ fontSize: "9px", letterSpacing: "0.26em", fontWeight: 600, marginBottom: "22px", opacity: 0.45 }}>
                CONTACT
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <a href="tel:03322604333" className="footer-link">+92 332 2604333</a>
                <a href="mailto:support@shopvoidtheory.com" className="footer-link">support@shopvoidtheory.com</a>
                <a href="https://wa.me/923322604333" target="_blank" rel="noopener noreferrer" className="footer-link">
                  WhatsApp
                </a>
                <a href="https://www.instagram.com/shop.void.theory/" target="_blank" rel="noopener noreferrer" className="footer-link">
                  Instagram
                </a>
              </div>
            </div>

            {/* NOVA.CS */}
            <div className="footer-nova-col" style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: "8px",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              paddingLeft: "40px",
            }}>
              <p style={{ fontSize: "9px", letterSpacing: "0.22em", opacity: 0.4, marginBottom: "6px" }}>
                WEBSITE BY
              </p>
              <p style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "0.14em", lineHeight: 1 }}>
                NOVA<span style={{ color: "var(--gold)" }}>.CS</span>
              </p>
              <a href="mailto:contact-us@nova.cs" className="footer-link" style={{ marginTop: "8px" }}>
                contact-us@nova.cs
              </a>
              <a href="https://nova.cs" target="_blank" rel="noopener noreferrer" className="footer-link">
                nova.cs
              </a>
            </div>

          </div>

          {/* Bottom bar */}
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 0 24px",
            flexWrap: "wrap",
            gap: "10px",
          }}>
            <p style={{ fontSize: "10px", letterSpacing: "0.14em", opacity: 0.25 }}>
              © 2026 VOID THEORY. ALL RIGHTS RESERVED.
            </p>
            <p style={{ fontSize: "10px", letterSpacing: "0.12em", opacity: 0.25 }}>
              KARACHI, PAKISTAN
            </p>
          </div>

        </div>
      </footer>

    </main>
  );
}
