
import Link from "next/link";

const products = [
  {
    name: "Khuwaaish Graphic Tee",
    price: "Rs. 2,490",
    image: "/images/khuwaaish-product.jpeg",
    slug: "khuwaaish",
  },
  {
    name: "Sabr Graphic Tee",
    price: "Rs. 2,490",
    image: "/images/sabr-product.jpeg",
    slug: "sabr",
  },
];

export default function Home() {
  return (
    <main className="home-page">
      <div className="announcement">
        MADE IN PAKISTAN · THE URDU SERIES — NOW INTRODUCING
      </div>

      <header className="navbar">
        <Link href="/" className="brand">
          VOID THEORY
          <span>BEYOND THE ORDINARY</span>
        </Link>

        <nav className="nav-links">
          <Link href="/shop/t-shirts">T-SHIRTS</Link>
          <Link href="/shop/hoodies">HOODIES</Link>
          <Link href="/about">OUR STORY</Link>
          <Link href="/contact">CONTACT US</Link>
        </nav>

        <div className="nav-actions">
          <Link href="/login">ACCOUNT</Link>
          <Link href="/your-cart">YOUR CART</Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image">
          <img
            src="/images/both-products-day.jpeg"
            alt="VOID THEORY Urdu Series collection"
          />
        </div>

        <div className="hero-content">
          <p className="eyebrow">THE URDU SERIES · CHAPTER 01</p>

          <h1>
            Beyond
            <br />
            the <em>ordinary.</em>
          </h1>

          <p className="hero-description">
            Stories, culture and expression.
            Discover clothing that carries meaning.
          </p>

          <Link href="/shop/t-shirts" className="primary-button">
            EXPLORE THE COLLECTION →
          </Link>
        </div>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE FIRST CHAPTER</p>
            <h2>Featured pieces.</h2>
          </div>

          <Link href="/shop/t-shirts">VIEW ALL T-SHIRTS →</Link>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <Link
              href={`/product/${product.slug}`}
              className="product-card"
              key={product.slug}
            >
              <div className="product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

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

      <footer className="footer">
        <h2>VOID THEORY</h2>
        <p>BEYOND THE ORDINARY.</p>
        <span>MADE IN PAKISTAN · EST. 2026</span>
      </footer>
    </main>
  );
}
