"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export type FormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitEnquiry(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const organisation = String(formData.get("organisation") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const trap = String(formData.get("website") ?? "").trim();

  if (trap) return { status: "idle", message: "" };

  if (!name || !email || !message) {
    return { status: "error", message: "Please fill in all required fields." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  try {
    await resend.emails.send({
      from: "Brandoscopy Enquiry <enquiries@brandoscopy.in>",
      to: "office@brandoscopy.in",
      replyTo: email,
      subject: `New enquiry from ${name}${organisation ? ` — ${organisation}` : ""}`,
      html: `
        <div style="font-family: Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; color: #0B0B0B;">
          <div style="margin-bottom: 32px; padding-bottom: 24px; border-bottom: 1px solid #E8E4DC;">
            <h1 style="font-size: 20px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; margin: 0;">
              BRANDOSCOPY<span style="color: #D73B1E;">.</span>
            </h1>
          </div>
          <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 24px;">New Enquiry</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #9B968E; width: 140px;">Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 15px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #9B968E;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 15px;"><a href="mailto:${email}" style="color: #D73B1E;">${email}</a></td>
            </tr>
            ${organisation ? `
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #9B968E;">Organisation</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 15px;">${organisation}</td>
            </tr>` : ""}
            ${service ? `
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #9B968E;">Service</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #E8E4DC; font-size: 15px;">${service}</td>
            </tr>` : ""}
            <tr>
              <td style="padding: 10px 0; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #9B968E; vertical-align: top;">Message</td>
              <td style="padding: 10px 0; font-size: 15px; line-height: 1.65; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
        </div>
      `,
    });

    return {
      status: "success",
      message: "Thank you. We will be in touch shortly.",
    };
  } catch (err) {
    console.error("Resend error:", err);
    return {
      status: "error",
      message: "Something went wrong. Please try again or email us directly.",
    };
  }
}
