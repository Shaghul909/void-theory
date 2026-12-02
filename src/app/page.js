import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import NewsletterForm from "@/components/NewsletterForm";

export const revalidate = 60;

// Rotating Urdu couplets — displayed randomly on each page load
const shers = [
  {
    urdu: "خواہشوں کا بوجھ اٹھائے چلتے رہے\nزندگی کا راز سمجھتے چلتے رہے",
    translation: "Carrying the weight of desires, we walked on — understanding the secret of life as we went.",
    poet: "VOID THEORY",
  },
  {
    urdu: "صبر کا پھل میٹھا ہوتا ہے\nہر رات کے بعد صبح ہوتی ہے",
    translation: "The fruit of patience is sweet. After every night comes the morning.",
    poet: "VOID THEORY",
  },
  {
    urdu: "یادوں کی کرنسی سے امیر ہیں ہم\nدل کے خزانے میں سب کچھ ہے",
    translation: "We are rich with the currency of memories — everything lives in the treasure of the heart.",
    poet: "VOID THEORY",
  },
];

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

  // Pick a sher based on the current minute so it rotates but stays stable per render
  const sher = shers[new Date().getMinutes() % shers.length];

  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image">
          <img
            src="/images/both-products-day.jpeg"
            alt="VOID THEORY Urdu Series collection"
          />
        </div>

        <div className="hero-content">
          <p className="eyebrow">
            THE URDU SERIES · CHAPTER 01
          </p>

          <h1>
            Beyond
            <br />
            the <em>ordinary.</em>
          </h1>

          <p className="hero-description">
            Stories, culture and expression.
            Discover clothing that carries meaning.
          </p>

          <Link href="/t-shirts" className="primary-button">
            EXPLORE THE COLLECTION →
          </Link>
        </div>
      </section>

      {/* Scrolling marquee */}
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
              <span className="marquee-item">خواہش · صبر · یادیں</span>
              <span className="marquee-item">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Collection */}
      <section className="collection" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE FIRST CHAPTER</p>
            <h2>Featured pieces.</h2>
          </div>

          <Link href="/t-shirts">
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
                />
                {/* Back image — shown on hover */}
                {product.images[1] && (
                  <img
                    src={product.images[1]}
                    alt={`${product.name} back view`}
                    className="img-back"
                  />
                )}
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>Rs. {product.price.toLocaleString("en-PK")}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Urdu Poetry Section */}
      <section className="urdu-poetry-section">
        <p className="eyebrow" style={{ color: "#98766A", marginBottom: "32px" }}>
          THE WORDS BEHIND THE WEAR
        </p>

        <p className="urdu-line">{sher.urdu}</p>
        <p className="urdu-translation">{sher.translation}</p>
        <p className="urdu-credit">{sher.poet}</p>
      </section>

      {/* Campaign Section */}
      <section className="campaign">
        <img
          src="/images/campaign-gallery.jpeg"
          alt="VOID THEORY campaign photography"
        />

        <div className="campaign-text">
          <p className="eyebrow">MORE THAN CLOTHING</p>
          <h2>Wear your story.</h2>
          <Link href="/about" className="text-link">
            DISCOVER OUR STORY →
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <div className="newsletter-strip">
        <h2>GET NOTIFIED BEFORE THE REST.</h2>
        <p>New drops, restocks and exclusive offers — straight to your inbox.</p>
        <NewsletterForm />
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="mx-auto max-w-[1450px] px-6 py-12 md:px-12 lg:px-16">

          <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-3 md:text-left">

            {/* Brand */}
            <div>
              <h2 className="text-2xl tracking-[0.15em]">VOID THEORY</h2>
              <p className="mt-3 text-xs tracking-[0.2em]">BEYOND THE ORDINARY.</p>
              <p className="mt-2 text-[10px] tracking-[0.2em] opacity-70">MADE IN PAKISTAN · EST. 2026</p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-5 text-xs font-semibold tracking-[0.25em]">SHOP</h3>
              <div className="space-y-3 text-sm">
                <Link href="/t-shirts" className="block transition hover:opacity-60">T-Shirts</Link>
                <Link href="/hoodies" className="block transition hover:opacity-60">Hoodies</Link>
                <Link href="/about" className="block transition hover:opacity-60">About Us</Link>
                <Link href="/track-order" className="block transition hover:opacity-60">Track Order</Link>
                <Link href="/contact" className="block transition hover:opacity-60">Contact</Link>
              </div>
            </div>

            {/* Customer Support */}
            <div className="md:justify-self-end">
              <h3 className="mb-5 text-xs font-semibold tracking-[0.25em]">SUPPORT</h3>
              <div className="space-y-3 text-sm">
                <a
                  href="https://wa.me/923322604333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition hover:opacity-60"
                >
                  WhatsApp: 03322604333
                </a>
                <a
                  href="https://www.instagram.com/shop.void.theory/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition hover:opacity-60"
                >
                  Instagram
                </a>
                <a
                  href="mailto:support@shopvoidtheory.com"
                  className="block transition hover:opacity-60"
                >
                  support@shopvoidtheory.com
                </a>
              </div>
            </div>

          </div>

          {/* NOVA.CS Credit */}
          <div className="mt-12 border-t border-white/20 pt-8 text-center">
            <p className="mb-3 text-[10px] font-medium tracking-[0.3em] text-[#D9B99A]">
              WEBSITE DESIGNED & DEVELOPED BY
            </p>
            <p className="text-3xl font-semibold tracking-[0.2em] text-[#F5EFE7] md:text-4xl">
              NOVA<span className="text-[#F5EFE7]">.CS</span>
            </p>
            <a
              href="mailto:contact-us@nova.cs"
              className="mt-4 inline-block text-sm tracking-wide text-[#D9B99A] transition hover:text-white"
            >
              contact-us@nova.cs
            </a>
          </div>

        </div>
      </footer>

    </main>
  );
}
