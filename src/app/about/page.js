
import Link from "next/link";
import {
  BookOpen,
  Palette,
  Feather,
  Layers,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Our Story",
  description:
    "The story behind VOID THEORY — where Urdu culture, language and artistic expression meet contemporary streetwear. Made in Pakistan with meaning.",
  openGraph: {
    title: "Our Story | VOID THEORY",
    description: "Where Urdu culture meets contemporary streetwear. Made in Pakistan.",
    images: [{ url: "/images/about section resized landscape.png", width: 1440, height: 420 }],
  },
};

const values = [
  {
    icon: BookOpen,
    title: "CULTURE",
    description:
      "Celebrating the beauty of Urdu language and cultural identity stitched into every design.",
  },
  {
    icon: Palette,
    title: "CREATIVITY",
    description:
      "Turning artistic ideas into distinctive wearable stories that speak without words.",
  },
  {
    icon: Layers,
    title: "MEANING",
    description:
      "Every design carries a thought, a feeling and a story beyond the ordinary.",
  },
  {
    icon: Feather,
    title: "IDENTITY",
    description:
      "Wear what represents you. Express what words cannot. This is your language.",
  },
];

export default function AboutPage() {
  return (
    <main style={{ background: "var(--cream)", color: "var(--burgundy-dark)" }}>

      {/* ABOUT HERO */}
      <section className="about-hero">
        <img
          src="/images/about section resized landscape.png"
          alt="VOID THEORY — The Urdu Series"
          style={{ objectPosition: "center center" }}
        />
        <div className="about-hero-overlay" />
        <div className="about-hero-content">
          <p style={{ fontSize: "9px", letterSpacing: "0.3em", fontWeight: 600, color: "var(--gold)", marginBottom: "16px" }}>
            OUR STORY
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(48px, 7vw, 90px)",
            fontWeight: 400,
            lineHeight: 1.05,
            margin: "0 0 20px",
          }}>
            Beyond the<br />ordinary.
          </h1>
          <p style={{ fontFamily: "'Noto Nastaliq Urdu', serif", direction: "rtl", fontSize: "16px", color: "var(--gold)", lineHeight: 2.2 }}>
            وہ لباس پہنو جو تم ہو
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          OUR STORY SECTION
      ═══════════════════════════════════════════════════════ */}
      <section style={{
        maxWidth: "1450px",
        margin: "0 auto",
        padding: "90px 6%",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "7%",
        alignItems: "center",
      }}
        className="about-story-grid"
      >
        <div style={{ overflow: "hidden", background: "var(--beige-light)" }}>
          <img
            src="/images/khuwaaish-model.jpeg"
            alt="VOID THEORY — Khuwaaish T-shirt"
            style={{ display: "block", width: "100%", height: "100%", minHeight: "480px", objectFit: "cover", objectPosition: "center 15%" }}
          />
        </div>

        <div>
          <p className="section-label">OUR STORY</p>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(36px, 4.5vw, 56px)",
            fontWeight: 400,
            lineHeight: 1.1,
            margin: "12px 0 28px",
          }}>
            The Idea Behind<br />VOID THEORY.
          </h2>

          <p style={{ fontSize: "15px", lineHeight: 1.9, color: "#5C4038", marginBottom: "18px" }}>
            VOID THEORY is built around the idea that clothing
            can be more than something you wear. It can represent
            a thought, a feeling, a story or a part of who you are.
          </p>

          <p style={{ fontSize: "15px", lineHeight: 1.9, color: "#5C4038" }}>
            Inspired by Urdu culture, language and artistic
            expression, we bring meaningful ideas into
            contemporary streetwear where every thread tells a tale.
          </p>

          <div style={{ width: "56px", height: "2px", background: "var(--burgundy-dark)", marginTop: "32px" }} />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          PHILOSOPHY / VALUES
      ═══════════════════════════════════════════════════════ */}
      <section style={{
        maxWidth: "1450px",
        margin: "0 auto",
        padding: "0 6% 90px",
      }}>
        <p className="section-label">OUR PHILOSOPHY</p>

        <h2 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(36px, 4.5vw, 54px)",
          fontWeight: 400,
          margin: "12px 0 48px",
          color: "var(--burgundy-dark)",
        }}>
          What We Stand For.
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "16px",
        }}>
          {values.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="about-value-card"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "24px",
                  background: "var(--warm-cream)",
                  padding: "32px",
                  border: "1px solid var(--beige-light)",
                  transition: "background 0.3s ease",
                  overflow: "hidden",
                }}
              >
                <div style={{
                  width: "56px",
                  flexShrink: 0,
                  borderRight: "1px solid var(--beige)",
                  paddingRight: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                  <Icon size={30} strokeWidth={1.2} />
                </div>

                <div>
                  <h3 style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "18px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    marginBottom: "8px",
                  }}>
                    {value.title}
                  </h3>
                  <p style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontStyle: "italic",
                    fontSize: "15px",
                    lineHeight: 1.7,
                    color: "#7A5248",
                  }}>
                    {value.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          OUR VISION
      ═══════════════════════════════════════════════════════ */}
      <section style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: "var(--warm-cream)",
        borderTop: "1px solid var(--beige-light)",
        borderBottom: "1px solid var(--beige-light)",
      }}
        className="about-vision-grid"
      >
        <div style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 7%",
        }}>
          <p className="section-label">OUR VISION</p>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(36px, 4.5vw, 56px)",
            fontWeight: 400,
            lineHeight: 1.1,
            margin: "12px 0 24px",
          }}>
            Where We're Headed.
          </h2>

          <p style={{
            maxWidth: "420px",
            fontSize: "15px",
            lineHeight: 1.9,
            color: "#5C4038",
          }}>
            To bring cultural inspiration into modern fashion
            and create designs that connect with people beyond
            appearance. Clothing that starts a conversation.
          </p>

          <div style={{ width: "56px", height: "2px", background: "var(--burgundy-dark)", marginTop: "32px" }} />
        </div>

        <div style={{ overflow: "hidden", minHeight: "400px" }}>
          <img
            src="/images/sabr-lifestyle.jpeg"
            alt="VOID THEORY — Sabr lifestyle"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center", display: "block" }}
          />
        </div>
      </section>

      {/* CLOSING BANNER */}
      <section style={{ padding: "80px 6%" }}>
        <div style={{
          position: "relative",
          overflow: "hidden",
          padding: "100px 6%",
          textAlign: "center",
          color: "var(--cream)",
        }}>
          {/* Background image */}
          <img
            src="/images/both-products-night.jpeg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute", inset: 0,
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center center",
            }}
          />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />

          {/* Content */}
          <div style={{ position: "relative", zIndex: 2 }}>
            <p style={{ fontSize: "9px", letterSpacing: "0.35em", color: "var(--gold)", marginBottom: "20px", fontWeight: 500 }}>
              VOID THEORY
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(48px, 8vw, 90px)",
              fontWeight: 400,
              lineHeight: 1.05,
              margin: "0 0 16px",
            }}>
              Wear your story.
            </h2>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              fontSize: "18px",
              color: "var(--gold)",
              opacity: 0.9,
              marginBottom: "20px",
            }}>
              Beyond the ordinary.
            </p>
            <div style={{ width: "1px", height: "48px", background: "var(--gold)", opacity: 0.4, margin: "0 auto 20px" }} />
            <p style={{ fontSize: "9px", letterSpacing: "0.35em", opacity: 0.6, marginBottom: "36px" }}>
              MADE IN PAKISTAN
            </p>
            <Link href="/t-shirts" className="btn-cream" style={{ display: "inline-flex" }}>
              EXPLORE THE COLLECTION
              <ArrowRight size={15} style={{ marginLeft: "10px" }} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
