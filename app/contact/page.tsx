import EnquiryForm from "@/components/EnquiryForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Begin a project with Brandoscopy — a specialist brand studio in New Delhi.",
};

export default function ContactPage() {
  return (
    <div className="contact-page container">
      <div className="contact-info">
        <span className="section-label">Get in Touch</span>
        <h1 className="t-h2" style={{ lineHeight: 1.1 }}>
          Every commission starts with a conversation.
        </h1>
        <p style={{ marginTop: "1.5rem" }}>
          We take on a small number of commissions each year. If the fit is right,
          we would like to hear from you.
        </p>
        <p>
          Use the form to introduce yourself and your project. We respond to every
          enquiry personally.
        </p>

        <ul style={{ marginTop: "2.5rem", paddingLeft: 0, listStyle: "none" }}>
          <li className="contact-info li" style={{ display: "flex", gap: "1rem", marginBottom: "0.75rem", fontSize: "0.9375rem", color: "#3a3a3a" }}>
            <span className="contact-dot" style={{ color: "var(--vermilion)", marginTop: "0.15em", flexShrink: 0 }}>●</span>
            <div>
              <strong style={{ display: "block", marginBottom: "0.1rem" }}>Email</strong>
              <a href="mailto:office@brandoscopy.in" style={{ color: "var(--vermilion)" }}>
                office@brandoscopy.in
              </a>
            </div>
          </li>
          <li style={{ display: "flex", gap: "1rem", marginBottom: "0.75rem", fontSize: "0.9375rem", color: "#3a3a3a" }}>
            <span style={{ color: "var(--vermilion)", marginTop: "0.15em", flexShrink: 0 }}>●</span>
            <div>
              <strong style={{ display: "block", marginBottom: "0.1rem" }}>Location</strong>
              New Delhi, India
            </div>
          </li>
          <li style={{ display: "flex", gap: "1rem", fontSize: "0.9375rem", color: "#3a3a3a" }}>
            <span style={{ color: "var(--vermilion)", marginTop: "0.15em", flexShrink: 0 }}>●</span>
            <div>
              <strong style={{ display: "block", marginBottom: "0.1rem" }}>Availability</strong>
              Limited commissions per year — currently accepting enquiries for 2025 / 2026.
            </div>
          </li>
        </ul>
      </div>

      <div className="contact-form-wrap">
        <h2 style={{ color: "var(--ivory)", fontSize: "1.25rem", fontWeight: 700, letterSpacing: "-0.01em", marginBottom: "2rem" }}>
          Start the conversation
        </h2>
        <EnquiryForm />
      </div>
    </div>
  );
}
