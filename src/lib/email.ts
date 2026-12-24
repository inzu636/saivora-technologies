import { Resend } from "resend";
import { escapeHtml, isValidConfiguredEmail, sanitizeText } from "@/lib/utils";
import type { ValidatedContactInput } from "@/lib/validation";

export interface EmailEnvOverrides {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

export interface EmailConfigStatus {
  configured: boolean;
  missing: string[];
}

function resolveEnvValues(overrides?: EmailEnvOverrides) {
  return {
    apiKey: (overrides?.RESEND_API_KEY ?? process.env.RESEND_API_KEY ?? "").trim(),
    toEmail: (overrides?.CONTACT_TO_EMAIL ?? process.env.CONTACT_TO_EMAIL ?? "").trim(),
    fromEmail: (overrides?.CONTACT_FROM_EMAIL ?? process.env.CONTACT_FROM_EMAIL ?? "").trim(),
  };
}

export function getEmailConfigStatus(overrides?: EmailEnvOverrides): EmailConfigStatus {
  const { apiKey, toEmail, fromEmail } = resolveEnvValues(overrides);
  const missing: string[] = [];
  if (!apiKey) missing.push("RESEND_API_KEY");
  if (!isValidConfiguredEmail(toEmail)) {
    missing.push("CONTACT_TO_EMAIL");
  }
  if (!fromEmail) {
    missing.push("CONTACT_FROM_EMAIL");
  }
  return {
    configured: missing.length === 0,
    missing,
  };
}

export async function sendContactInquiryEmail(
  data: ValidatedContactInput,
  overrides?: EmailEnvOverrides
): Promise<{ sent: boolean; error?: string; notConfigured?: boolean }> {
  const status = getEmailConfigStatus(overrides);
  if (!status.configured) {
    return {
      sent: false,
      notConfigured: true,
      error:
        "Email delivery is not configured yet on this server. Please configure RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL.",
    };
  }

  const { apiKey, toEmail, fromEmail } = resolveEnvValues(overrides);

  const resend = new Resend(apiKey);

  const safeName = escapeHtml(sanitizeText(data.fullName));
  const safeEmail = escapeHtml(sanitizeText(data.email));
  const safePhone = escapeHtml(sanitizeText(data.phone));
  const safeCompany = escapeHtml(sanitizeText(data.companyName || "Not provided"));
  const safeService = escapeHtml(sanitizeText(data.service));
  const safeBudget = escapeHtml(sanitizeText(data.budget || "Not specified"));
  const safeMessage = escapeHtml(sanitizeText(data.message)).replaceAll("\n", "<br />");

  const plainText = [
    "New Business Inquiry – SAIVORA TECHNOLOGIES",
    "--------------------------------------------",
    `Full Name: ${sanitizeText(data.fullName)}`,
    `Email: ${sanitizeText(data.email)}`,
    `Phone: ${sanitizeText(data.phone)}`,
    `Company: ${sanitizeText(data.companyName || "Not provided")}`,
    `Service Required: ${sanitizeText(data.service)}`,
    `Project Budget: ${sanitizeText(data.budget || "Not specified")}`,
    "",
    "Project Details:",
    sanitizeText(data.message),
  ].join("\n");

  const html = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F4F7FA;font-family:Inter,Arial,sans-serif;color:#192B42;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E5EBF2;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="background:#080D1B;padding:24px 28px;color:#F8FAFC;">
          <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#38BDF8;font-weight:700;">SAIVORA TECHNOLOGIES</div>
          <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;font-weight:700;color:#F8FAFC;">New Website Inquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;color:#68788C;width:150px;font-size:13px;">Full Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;font-size:14px;font-weight:600;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;color:#68788C;font-size:13px;">Email Address</td>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;font-size:14px;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;color:#68788C;font-size:13px;">Phone Number</td>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;font-size:14px;">${safePhone}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;color:#68788C;font-size:13px;">Company Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;font-size:14px;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;color:#64748B;font-size:13px;">Service Required</td>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;font-size:14px;font-weight:600;color:#4F46E5;">${safeService}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;color:#68788C;font-size:13px;">Project Budget</td>
              <td style="padding:10px 0;border-bottom:1px solid #E5EBF2;font-size:14px;">${safeBudget}</td>
            </tr>
          </table>
          <div style="margin-top:20px;">
            <div style="font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#68788C;font-weight:700;margin-bottom:8px;">Project Details</div>
            <div style="background:#F4F7FA;border:1px solid #E5EBF2;border-radius:8px;padding:16px;font-size:14px;line-height:1.6;color:#192B42;">${safeMessage}</div>
          </div>
        </td>
      </tr>
      <tr>
        <td style="background:#F4F7FA;padding:14px 28px;border-top:1px solid #E5EBF2;font-size:12px;color:#68788C;">
          Reply directly to this email to respond to ${safeName}. Sent via the SAIVORA TECHNOLOGIES contact form.
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  try {
    const result = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: sanitizeText(data.email),
      subject: `New Inquiry: ${sanitizeText(data.service)} – ${sanitizeText(data.fullName)}`,
      html,
      text: plainText,
    });

    if (result.error) {
      console.error("[contact-api] Resend rejected email send:", result.error.name || "unknown_error");
      return {
        sent: false,
        error: "Unable to send your inquiry right now. Please try again later.",
      };
    }

    return { sent: true };
  } catch (err) {
    console.error(
      "[contact-api] Unexpected error sending inquiry email:",
      err instanceof Error ? err.name : "unknown_error"
    );
    return {
      sent: false,
      error: "An unexpected error occurred while sending your inquiry. Please try again later.",
    };
  }
}
