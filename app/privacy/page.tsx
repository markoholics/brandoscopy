import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy · BrandoScopy",
  description: "How BrandoScopy handles your information.",
};

export default function PrivacyPage() {
  return (
    <main style={{ background: "#FAF6EE", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #EBC2BF", padding: "32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <a href="/" style={{ fontSize: 15, fontWeight: 500, letterSpacing: "0.16em", textTransform: "uppercase", color: "#2c1215", textDecoration: "none" }}>
          BrandoScopy
        </a>
        <a href="/" style={{ fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "#9a7578", textDecoration: "none" }}>
          ← Back
        </a>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "80px 32px 120px" }}>
        <p style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#5F101C", marginBottom: 24, fontWeight: 500 }}>
          Privacy
        </p>
        <h1
          className="font-display"
          style={{
            fontSize: "clamp(32px, 5vw, 56px)",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            color: "#2c1215",
            lineHeight: 1.05,
            marginBottom: 64,
          }}
        >
          How we handle
          <br />
          your information.
        </h1>

        <div style={{ display: "flex", flexDirection: "column", gap: 48, color: "#2c1215" }}>
          <section>
            <h2
              className="font-display"
              style={{ fontSize: 22, fontWeight: 400, color: "#2c1215", marginBottom: 16, letterSpacing: "-0.01em" }}
            >
              What we collect
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "#6b4147" }}>
              When you write to us through the contact form, we collect only what you share: your name, the nature of your enquiry, your contact details, and any context you choose to provide. We do not use tracking pixels, behavioural analytics, or third-party advertising technologies on this website.
            </p>
          </section>

          <div style={{ borderTop: "1px solid #EBC2BF" }} />

          <section>
            <h2
              className="font-display"
              style={{ fontSize: 22, fontWeight: 400, color: "#2c1215", marginBottom: 16, letterSpacing: "-0.01em" }}
            >
              How we use it
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "#6b4147" }}>
              Information submitted through our contact form is used solely to respond to your introduction. We do not sell, rent, or share your information with third parties for marketing purposes. Every brief we receive is treated with full discretion.
            </p>
          </section>

          <div style={{ borderTop: "1px solid #EBC2BF" }} />

          <section>
            <h2
              className="font-display"
              style={{ fontSize: 22, fontWeight: 400, color: "#2c1215", marginBottom: 16, letterSpacing: "-0.01em" }}
            >
              Confidentiality
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "#6b4147" }}>
              Discretion is foundational to how we work. Client names, project details, and all correspondence are held in strict confidence. We do not discuss active or former engagements without explicit permission from the individuals involved.
            </p>
          </section>

          <div style={{ borderTop: "1px solid #EBC2BF" }} />

          <section>
            <h2
              className="font-display"
              style={{ fontSize: 22, fontWeight: 400, color: "#2c1215", marginBottom: 16, letterSpacing: "-0.01em" }}
            >
              Contact
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: "#6b4147" }}>
              If you have any questions about how your information is handled, write to us at{" "}
              <a
                href="mailto:office@brandoscopy.in"
                style={{ color: "#5F101C", textDecoration: "none", borderBottom: "1px solid #EBC2BF", paddingBottom: 1 }}
              >
                office@brandoscopy.in
              </a>
              .
            </p>
          </section>

          <div style={{ borderTop: "1px solid #EBC2BF", paddingTop: 32 }}>
            <p style={{ fontSize: 12, color: "#9a7578", letterSpacing: "0.04em" }}>
              Last updated: December 2025
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
