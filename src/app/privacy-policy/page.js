import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description:
    "VOID THEORY Privacy Policy. Learn how we collect, use and protect your personal information when you shop with us.",
  robots: { index: true, follow: true },
};

const sections = [
  {
    number: "01",
    title: "Introduction",
    content: `Welcome to VOID THEORY. We respect your privacy and are committed to protecting the personal information you share with us when visiting our website or placing an order.\n\nThis Privacy Policy explains what information we collect, how we use it, and how we protect it.`,
  },
  {
    number: "02",
    title: "Information We Collect",
    subsections: [
      {
        heading: "Personal Information",
        items: [
          "Full name",
          "Phone number",
          "Email address",
          "Delivery address",
          "City",
          "Postal code (optional)",
        ],
      },
      {
        heading: "Order Information",
        items: [
          "Products purchased",
          "Selected sizes and quantities",
          "Order total",
          "Shipping information",
          "Order status",
        ],
      },
      {
        heading: "Contact Information",
        content:
          "When you contact us through our contact form, we may collect your name, email address, subject and message.",
      },
    ],
  },
  {
    number: "03",
    title: "How We Use Your Information",
    items: [
      "Process and confirm customer orders.",
      "Arrange deliveries and communicate with customers.",
      "Respond to customer questions and support requests.",
      "Provide order updates.",
      "Improve our website and shopping experience.",
      "Prevent fraudulent or unauthorized transactions.",
    ],
    note: "We do not sell customers' personal information.",
  },
  {
    number: "04",
    title: "Guest Checkout",
    content:
      "VOID THEORY currently offers guest checkout. Customers do not need to create an account to place an order.\n\nInformation provided during checkout is used to process and deliver the order.",
  },
  {
    number: "05",
    title: "Cookies and Local Storage",
    content:
      "Our website may use browser storage technologies to remember shopping cart items, wishlist selections and other shopping preferences.\n\nThese technologies help maintain your shopping experience between visits.\n\nYou can manage or clear browser storage through your browser settings. Clearing this information may remove saved cart or wishlist items.",
  },
  {
    number: "06",
    title: "Third-Party Services",
    content:
      "Our website may contain links to external services, including WhatsApp and Instagram.\n\nWhen you visit these external platforms, their respective privacy policies and terms apply. VOID THEORY does not control how these third parties collect or process information.",
  },
  {
    number: "07",
    title: "Data Security",
    content:
      "We take reasonable measures to protect customer information against unauthorized access, misuse, alteration or disclosure.\n\nAccess to administrative information is intended to be restricted to authorized personnel.\n\nHowever, no online platform or electronic storage method can guarantee absolute security.",
  },
  {
    number: "08",
    title: "Data Retention",
    content:
      "We retain customer and order information for as long as reasonably necessary to fulfil orders, provide customer support, maintain business records and meet applicable legal obligations.",
  },
  {
    number: "09",
    title: "Your Privacy Choices",
    content: "You may contact us to:",
    items: [
      "Ask what personal information we hold about you.",
      "Request correction of inaccurate information.",
      "Ask questions about how your information is used.",
      "Request deletion of information where appropriate and legally permissible.",
    ],
    note: "Some information may need to be retained for legitimate business or legal purposes.",
  },
  {
    number: "10",
    title: "Children's Privacy",
    content:
      "Our website is intended for general retail customers. We do not knowingly seek to collect personal information from children without appropriate permission.",
  },
  {
    number: "11",
    title: "Changes to This Policy",
    content:
      "VOID THEORY may update this Privacy Policy when website features, business practices or applicable requirements change.\n\nAny updated version will be published on this page with a revised update date.",
  },
  {
    number: "12",
    title: "Contact Us",
    content: "If you have questions about this Privacy Policy or how your information is handled, contact us:",
    contact: true,
  },
];

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p style={{ fontSize: "13px", color: "#98766A", letterSpacing: "0.08em" }}>
          Last Updated: December 3, 2026
        </p>
      </section>

      {/* Sections */}
      <section style={{ maxWidth: "860px", margin: "0 auto", padding: "56px 6% 100px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "52px" }}>
          {sections.map((section) => (
            <div
              key={section.number}
              style={{ paddingBottom: "52px", borderBottom: "1px solid var(--beige-light)" }}
            >
              {/* Section heading */}
              <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "20px" }}>
                <span style={{
                  fontSize: "9px",
                  letterSpacing: "0.14em",
                  color: "var(--gold)",
                  fontWeight: 600,
                  minWidth: "24px",
                  flexShrink: 0,
                }}>
                  {section.number}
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

              <div style={{ paddingLeft: "40px" }}>

                {/* Plain text content */}
                {section.content && section.content.split("\n\n").map((para, i) => (
                  <p key={i} style={{
                    fontSize: "14px",
                    lineHeight: 1.9,
                    color: "#5C4038",
                    marginBottom: "14px",
                  }}>
                    {para}
                  </p>
                ))}

                {/* Bullet items */}
                {section.items && (
                  <ul style={{ listStyle: "none", margin: "12px 0 0", padding: 0 }}>
                    {section.items.map((item, i) => (
                      <li key={i} style={{
                        display: "flex",
                        gap: "12px",
                        fontSize: "14px",
                        lineHeight: 1.9,
                        color: "#5C4038",
                        paddingBottom: "6px",
                      }}>
                        <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Highlighted note */}
                {section.note && (
                  <p style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--burgundy-dark)",
                    marginTop: "16px",
                    letterSpacing: "0.02em",
                  }}>
                    {section.note}
                  </p>
                )}

                {/* Subsections (for section 2) */}
                {section.subsections && section.subsections.map((sub, si) => (
                  <div key={si} style={{ marginBottom: "28px" }}>
                    <p style={{
                      fontSize: "10px",
                      letterSpacing: "0.22em",
                      fontWeight: 600,
                      color: "var(--burgundy-dark)",
                      marginBottom: "12px",
                    }}>
                      {sub.heading.toUpperCase()}
                    </p>
                    {sub.content && (
                      <p style={{ fontSize: "14px", lineHeight: 1.9, color: "#5C4038" }}>
                        {sub.content}
                      </p>
                    )}
                    {sub.items && (
                      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                        {sub.items.map((item, ii) => (
                          <li key={ii} style={{
                            display: "flex",
                            gap: "12px",
                            fontSize: "14px",
                            lineHeight: 1.9,
                            color: "#5C4038",
                          }}>
                            <span style={{ color: "var(--gold)", flexShrink: 0 }}>—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {/* Contact block */}
                {section.contact && (
                  <div style={{
                    marginTop: "16px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}>
                    <p style={{ fontSize: "14px", lineHeight: 1.9, color: "#5C4038", fontWeight: 600 }}>
                      VOID THEORY
                    </p>
                    <a href="tel:03302506568" style={{
                      fontSize: "14px", color: "#5C4038", lineHeight: 1.9,
                      transition: "color 0.2s",
                    }}>
                      Phone / WhatsApp: 03302506568
                    </a>
                    <a href="mailto:support@voidtheory.com" style={{
                      fontSize: "14px", color: "#5C4038", lineHeight: 1.9,
                      transition: "color 0.2s",
                    }}>
                      support@voidtheory.com
                    </a>
                    <a
                      href="https://www.instagram.com/shop.void.theory/"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: "14px", color: "#5C4038", lineHeight: 1.9 }}
                    >
                      instagram.com/shop.void.theory
                    </a>
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

        {/* Footer tagline */}
        <div style={{ textAlign: "center", paddingTop: "32px" }}>
          <p style={{
            fontFamily: "'Noto Nastaliq Urdu', serif",
            direction: "rtl",
            fontSize: "16px",
            color: "var(--gold)",
            lineHeight: 2.2,
            marginBottom: "12px",
          }}>
            وہ لباس پہنو جو تم ہو
          </p>
          <p style={{ fontSize: "9px", letterSpacing: "0.26em", opacity: 0.4 }}>
            BEYOND THE ORDINARY · MADE IN PAKISTAN
          </p>
        </div>

      </section>

    </main>
  );
}
