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
    // 1. Notify the studio at contact@brandoscopy.in
    await resend.emails.send({
      from: "Brandoscopy <office@brandoscopy.in>",
      to: "contact@brandoscopy.in",
      replyTo: email,
      subject: `New enquiry — ${name}${organisation ? ` · ${organisation}` : ""}`,
      html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F7F5EF;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F7F5EF;padding:48px 24px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border:1px solid #E8E4DC;">
      <tr><td style="background:#0B0B0B;padding:28px 40px;">
        <span style="font-size:15px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#F7F5EF;">BRANDOSCOPY<span style="color:#D73B1E;">.</span></span>
      </td></tr>
      <tr><td style="padding:40px 40px 24px;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#9B968E;">New Enquiry</p>
        <h1 style="margin:0;font-size:26px;font-weight:700;color:#0B0B0B;letter-spacing:-0.02em;">${name}</h1>
        ${organisation ? `<p style="margin:6px 0 0;font-size:14px;color:#6B6560;">${organisation}</p>` : ""}
      </td></tr>
      <tr><td style="padding:0 40px;"><div style="height:1px;background:#E8E4DC;"></div></td></tr>
      <tr><td style="padding:32px 40px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#9B968E;width:130px;vertical-align:top;">Email</td>
            <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;font-size:14px;color:#0B0B0B;"><a href="mailto:${email}" style="color:#D73B1E;text-decoration:none;">${email}</a></td>
          </tr>
          ${service ? `<tr>
            <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#9B968E;vertical-align:top;">Service</td>
            <td style="padding:10px 0;border-bottom:1px solid #E8E4DC;font-size:14px;color:#0B0B0B;">${service}</td>
          </tr>` : ""}
          <tr>
            <td style="padding:16px 0 0;font-size:11px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#9B968E;vertical-align:top;">Message</td>
            <td style="padding:16px 0 0;font-size:14px;color:#0B0B0B;line-height:1.75;white-space:pre-wrap;">${message}</td>
          </tr>
        </table>
      </td></tr>
      <tr><td style="padding:0 40px 40px;">
        <a href="mailto:${email}" style="display:inline-block;padding:12px 28px;background:#0B0B0B;color:#F7F5EF;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;">Reply to ${name} →</a>
      </td></tr>
      <tr><td style="background:#F7F5EF;padding:20px 40px;border-top:1px solid #E8E4DC;">
        <p style="margin:0;font-size:11px;color:#9B968E;letter-spacing:0.06em;">BRANDOSCOPY · Mumbai, India · brandoscopy.in</p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`,
    });

    // 2. Auto-reply to the enquirer from office@brandoscopy.in
    await resend.emails.send({
      from: "Brandoscopy <office@brandoscopy.in>",
      to: email,
      subject: "Your enquiry has been received.",
      html: `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#F7F5EF;font-family:Helvetica Neue,Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F7F5EF;padding:48px 24px;">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#0B0B0B;">
      <tr><td style="padding:40px 48px 32px;">
        <span style="font-size:15px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#F7F5EF;">BRANDOSCOPY<span style="color:#D73B1E;">.</span></span>
      </td></tr>
      <tr><td style="padding:0 48px;"><div style="height:1px;background:rgba(255,255,255,0.1);"></div></td></tr>
      <tr><td style="padding:40px 48px;">
        <p style="margin:0 0 24px;font-size:22px;font-weight:700;color:#F7F5EF;letter-spacing:-0.02em;line-height:1.3;">Thank you, ${name}.</p>
        <p style="margin:0 0 20px;font-size:15px;color:rgba(247,245,239,0.7);line-height:1.75;">
          Your enquiry has been received. We review every note personally and respond only when the fit is right — which means our replies, when they come, are worth waiting for.
        </p>
        <p style="margin:0 0 20px;font-size:15px;color:rgba(247,245,239,0.7);line-height:1.75;">
          If your matter is time-sensitive, you are welcome to reach us directly at <a href="mailto:office@brandoscopy.in" style="color:#D73B1E;text-decoration:none;">office@brandoscopy.in</a>.
        </p>
        <p style="margin:0;font-size:15px;color:rgba(247,245,239,0.45);line-height:1.75;font-style:italic;">— The Brandoscopy Studio</p>
      </td></tr>
      <tr><td style="padding:0 48px;"><div style="height:1px;background:rgba(255,255,255,0.1);"></div></td></tr>
      <tr><td style="padding:24px 48px;">
        <p style="margin:0;font-size:11px;color:rgba(247,245,239,0.3);letter-spacing:0.08em;text-transform:uppercase;">Brandoscopy · Mumbai, India · brandoscopy.in</p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`,
    });

    return {
      status: "success",
      message: "Your enquiry has been received. We will be in touch.",
    };
  } catch (err) {
    console.error("Resend error:", err);
    return {
      status: "error",
      message: "Something went wrong. Please try again or email us directly at office@brandoscopy.in.",
    };
  }
}
