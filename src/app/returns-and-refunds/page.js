import Link from "next/link";

export const metadata = {
  title: "Returns & Refunds Policy",
  description:
    "VOID THEORY returns and refunds policy. We want you to love what you wear. Read our policy on returns, exchanges and order issues.",
};

const sections = [
  {
    title: "Our Commitment",
    content:
      "We want every VOID THEORY piece to feel right from the moment you open the package. If something is not as expected, we are here to make it right.",
  },
  {
    title: "Return Window",
    content:
      "You may request a return within 7 days of receiving your order. After 7 days, we are unable to accept returns unless the item has a manufacturing defect.",
  },
  {
    title: "Eligible Items",
    items: [
      "Items must be unworn, unwashed and in original condition.",
      "Tags must be attached and packaging must be intact.",
      "Items purchased on sale or at a discounted price are not eligible for return.",
      "Items marked as final sale cannot be returned or exchanged.",
    ],
  },
  {
    title: "Defective or Wrong Items",
    content:
      "If you received a defective item or the wrong product, please contact us within 48 hours of delivery with your order number and clear photos of the issue. We will arrange a replacement or full refund at no additional cost.",
  },
  {
    title: "Exchange Policy",
    content:
      "We currently offer size exchanges subject to stock availability. Contact us on WhatsApp or by email with your order number and the size you need. We will confirm availability and guide you through the process.",
  },
  {
    title: "Refund Process",
    items: [
      "Approved refunds are processed within 5–7 business days.",
      "Refunds are issued to the original payment method where applicable.",
      "Since we operate Cash on Delivery only, refunds are processed via bank transfer. Please provide your bank details when submitting a return request.",
      "Shipping charges are non-refundable unless the return is due to our error.",
    ],
  },
  {
    title: "How to Request a Return",
    items: [
      "WhatsApp us at 03322604333 with your order number and reason.",
      "Or email support@shopvoidtheory.com with photos if the item is defective.",
      "Our team will respond within 24 hours on working days.",
      "Do not ship items back without prior approval — unapproved returns will not be accepted.",
    ],
  },
  {
    title: "Shipping Costs for Returns",
    content:
      "Return shipping costs are the responsibility of the customer unless the return is due to a defect or error on our part. We recommend using a tracked shipping service as we cannot be responsible for items lost in transit.",
  },
];

export default function ReturnsPage() {
  return (
    <main style={{ background: "var(--cream)", color: "var(--burgundy-dark)", minHeight: "100vh" }}>

      {/* Header */}
      <section style={{
        maxWidth: "860px",
        margin: "0 auto",
        padding: "80px 6% 48px",
        borderBottom: "1px solid var(--beige-light)",
      }}>
        <p style={{ fontSize: "9px", letterSpacing: "0.3em", fontWeight: 600, color: "var(--gold)", marginBottom: "16px" }}>
          VOID THEORY
        </p>
        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "clamp(40px, 6vw, 72px)",
          fontWeight: 400,
          lineHeight: 1.05,
          margin: "0 0 20px",
        }}>
          Returns &amp; Refunds
        </h1>
        <p style={{ fontSize: "14px", lineHeight: 1.9, color: "#7A5248", maxWidth: "520px" }}>
          Last updated: January 2026. If you have any questions about this policy,
          please reach out before placing your order.
        </p>
      </section>

      {/* Policy sections */}
      <section style={{ maxWidth: "860px", margin: "0 auto", padding: "56px 6% 100px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {sections.map((section, i) => (
            <div
              key={i}
              style={{
                paddingBottom: "48px",
                borderBottom: "1px solid var(--beige-light)",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "16px" }}>
                <span style={{
                  fontSize: "9px",
                  letterSpacing: "0.14em",
                  color: "var(--gold)",
                  fontWeight: 600,
                  minWidth: "24px",
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "22px",
                  fontWeight: 500,
                  margin: 0,
                }}>
                  {section.title}
                </h2>
              </div>

              {section.content && (
                <p style={{
                  fontSize: "14px",
                  lineHeight: 1.9,
                  color: "#5C4038",
                  paddingLeft: "40px",
                }}>
                  {section.content}
                </p>
              )}

              {section.items && (
                <ul style={{ paddingLeft: "40px", margin: 0, listStyle: "none" }}>
                  {section.items.map((item, j) => (
                    <li key={j} style={{
                      fontSize: "14px",
                      lineHeight: 1.9,
                      color: "#5C4038",
                      paddingBottom: "8px",
                      display: "flex",
                      gap: "12px",
                    }}>
                      <span style={{ color: "var(--gold)", flexShrink: 0, marginTop: "2px" }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div style={{
          marginTop: "64px",
          padding: "40px",
          background: "var(--warm-cream)",
          border: "1px solid var(--beige-light)",
          textAlign: "center",
        }}>
          <p style={{ fontSize: "9px", letterSpacing: "0.26em", color: "var(--gold)", fontWeight: 600, marginBottom: "12px" }}>
            NEED HELP?
          </p>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "24px",
            fontWeight: 400,
            marginBottom: "20px",
          }}>
            We are here to help.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <a
              href="https://wa.me/923322604333"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              WHATSAPP US
            </a>
            <a
              href="mailto:support@shopvoidtheory.com"
              className="btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "transparent",
                color: "var(--burgundy-dark)",
                borderColor: "var(--burgundy-dark)",
              }}
            >
              EMAIL US
            </a>
          </div>
        </div>

      </section>

    </main>
  );
}
