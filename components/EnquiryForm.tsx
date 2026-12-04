"use client";

import { useActionState } from "react";
import { submitEnquiry, type FormState } from "@/app/actions";

const initial: FormState = { status: "idle", message: "" };

export default function EnquiryForm() {
  const [state, action, pending] = useActionState(submitEnquiry, initial);

  if (state.status === "success") {
    return (
      <div style={{ padding: "3rem", textAlign: "center" }}>
        <p style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "0.75rem" }}>
          Message received.
        </p>
        <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.65 }}>
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate>
      {/* Honeypot */}
      <div className="form-trap" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="f-name">Name *</label>
          <input id="f-name" name="name" type="text" required autoComplete="name" placeholder="Your full name" />
        </div>
        <div className="field">
          <label htmlFor="f-email">Email *</label>
          <input id="f-email" name="email" type="email" required autoComplete="email" placeholder="your@email.com" />
        </div>
        <div className="field">
          <label htmlFor="f-org">Organisation</label>
          <input id="f-org" name="organisation" type="text" autoComplete="organization" placeholder="Company or personal brand" />
        </div>
        <div className="field">
          <label htmlFor="f-service">What are you looking for?</label>
          <select id="f-service" name="service" defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Personal Brand Architecture</option>
            <option>Celebrity / Public Figure Identity</option>
            <option>Luxury Brand Identity</option>
            <option>Reputation Management</option>
            <option>Editorial Direction</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div className="field form-full">
          <label htmlFor="f-message">Tell us about your project *</label>
          <textarea
            id="f-message"
            name="message"
            required
            rows={5}
            placeholder="A brief description of who you are and what you're hoping to achieve."
          />
        </div>
      </div>

      {state.status === "error" && (
        <p className="form-status error" role="alert">{state.message}</p>
      )}

      <div style={{ marginTop: "1.5rem" }}>
        <button type="submit" className="btn btn-vermilion" disabled={pending}>
          {pending ? "Sending…" : "Send Enquiry →"}
        </button>
      </div>
    </form>
  );
}
