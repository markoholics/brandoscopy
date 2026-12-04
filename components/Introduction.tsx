"use client";

import { useState } from "react";
import { submitContact } from "@/app/actions";

export default function Introduction() {
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const result = await submitContact(new FormData(e.currentTarget));
    setStatus(result);
    setLoading(false);
    if (result.success) (e.target as HTMLFormElement).reset();
  }

  return (
    <section className="introduction wrap" id="contact">
      <h2 className="line">Every commission starts with a conversation.</h2>
      <div className="intro-columns">
        {/* Left: about */}
        <div className="intro-about">
          <p className="quote-contact">If you are here, someone already thought you belonged.</p>
          <ul className="intro-list">
            <li>Every brief treated with full discretion</li>
            <li>Response within 48 hours</li>
            <li>Introduction-only engagements</li>
          </ul>
          <p className="direct">Or write directly: <a href="mailto:office@brandoscopy.in">office@brandoscopy.in</a></p>
        </div>

        {/* Right: form */}
        <form className="letter" onSubmit={handleSubmit} noValidate>
          <p className="salutation">Dear BrandoScopy,</p>

          <div className="field">
            <label htmlFor="letter-name">My name is</label>
            <input id="letter-name" name="name" type="text" autoComplete="name" maxLength={120} required />
          </div>

          <div className="field">
            <label htmlFor="letter-company">Of the brand or project <span>(optional)</span></label>
            <input id="letter-company" name="company" type="text" autoComplete="organization" maxLength={120} />
          </div>

          <div className="field">
            <label htmlFor="letter-engagement">I am writing about <span>(optional)</span></label>
            <select id="letter-engagement" name="engagement">
              <option value="">Select one</option>
              <option>Celebrity identity</option>
              <option>Founder positioning</option>
              <option>Luxury house</option>
              <option>Heritage brand</option>
              <option>Cultural icon</option>
              <option>Other</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="letter-message">Here is what I hope to build <span>(optional)</span></label>
            <textarea id="letter-message" name="message" rows={5} maxLength={4000} />
          </div>

          <div className="field">
            <label htmlFor="letter-email">You can reach me at</label>
            <input id="letter-email" name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} required />
          </div>

          <div className="field">
            <label htmlFor="letter-referrer">I was introduced by <span>(optional)</span></label>
            <input id="letter-referrer" name="referrer" type="text" maxLength={120} />
          </div>

          {/* Honeypot */}
          <div className="trap" aria-hidden="true">
            <label htmlFor="letter-website">Website</label>
            <input id="letter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          {status && (
            <p className="form-status" style={{ color: status.success ? "var(--ink)" : "var(--red-deep)" }}>
              {status.message}
            </p>
          )}

          <button
            className="button form-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending…" : "Send introduction"}
          </button>
        </form>
      </div>
    </section>
  );
}
