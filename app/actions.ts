"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitContact(formData: FormData) {
  const name = formData.get("name") as string;
  const company = formData.get("company") as string;
  const email = formData.get("email") as string;
  const engagement = formData.get("engagement") as string;
  const message = formData.get("message") as string;
  const referrer = formData.get("referrer") as string;
  const website = formData.get("website") as string;

  if (website) return { success: false, message: "" };

  if (!name || !email) {
    return { success: false, message: "Name and email are required." };
  }

  const { error } = await resend.emails.send({
    from: "BrandoScopy <office@brandoscopy.in>",
    to: "office@brandoscopy.in",
    replyTo: email,
    subject: `New introduction: ${name}${company ? ` · ${company}` : ""}`,
    html: `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1d1211;">
        <div style="background: #1d1211; padding: 32px 40px;">
          <p style="color: #e4e2dd; font-size: 13px; letter-spacing: 0.16em; text-transform: uppercase; margin: 0;">BrandoScopy</p>
          <p style="color: rgba(228,226,221,0.6); font-size: 11px; margin: 8px 0 0;">New project introduction</p>
        </div>
        <div style="background: #e4e2dd; padding: 40px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5a4f4c; width: 140px;">Name</td><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 15px;">${name}</td></tr>
            ${company ? `<tr><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5a4f4c;">Brand/Project</td><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 15px;">${company}</td></tr>` : ""}
            <tr><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5a4f4c;">Email</td><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 15px;"><a href="mailto:${email}" style="color: #ff3131;">${email}</a></td></tr>
            ${engagement ? `<tr><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5a4f4c;">Engagement</td><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 15px;">${engagement}</td></tr>` : ""}
            ${referrer ? `<tr><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5a4f4c;">Introduced by</td><td style="padding: 12px 0; border-bottom: 1px solid #1d12112e; font-size: 15px;">${referrer}</td></tr>` : ""}
            ${message ? `<tr><td style="padding: 16px 0; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #5a4f4c; vertical-align: top;">Project</td><td style="padding: 16px 0; font-size: 15px; line-height: 1.7;">${message.replace(/\n/g, "<br/>")}</td></tr>` : ""}
          </table>
        </div>
        <div style="background: #d5d2cb; padding: 24px 40px;">
          <p style="font-size: 11px; color: #5a4f4c; margin: 0;">Reply directly to this email to respond to ${name}.</p>
        </div>
      </div>
    `,
  });

  if (error) {
    console.error("[contact form] Resend error:", error);
    return { success: false, message: "Something went wrong. Please email us directly at office@brandoscopy.in." };
  }

  return { success: true, message: "Thank you. We will be in touch within 48 hours." };
}
