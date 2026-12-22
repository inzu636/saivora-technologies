import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { checkRateLimit, type CloudflareRateLimitBinding } from "@/lib/rate-limit";
import { sendContactInquiryEmail, type EmailEnvOverrides } from "@/lib/email";
import { contactFormSchema } from "@/lib/validation";

interface WorkerBindings extends EmailEnvOverrides {
  CONTACT_RATE_LIMITER?: CloudflareRateLimitBinding;
}

async function getWorkerBindings(): Promise<WorkerBindings | undefined> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    return ctx?.env as WorkerBindings | undefined;
  } catch {
    // Expected when running outside Cloudflare Workers (e.g. local `next dev` / `next start`)
    return undefined;
  }
}

function getClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  const bindings = await getWorkerBindings();
  const clientIp = getClientIp(request);
  const rate = await checkRateLimit(clientIp, bindings?.CONTACT_RATE_LIMITER);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many inquiry attempts. Please wait a few minutes before trying again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rate.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please check your form entries and try again.",
      },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return NextResponse.json(
      {
        ok: false,
        message: "Please review the highlighted fields and correct any errors.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  // Honeypot check — quietly accept spam submissions without sending emails
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        message: "Thank you for reaching out. Your inquiry has been received.",
      },
      { status: 200 }
    );
  }

  const emailResult = await sendContactInquiryEmail(parsed.data, bindings);

  if (!emailResult.sent) {
    if (emailResult.notConfigured) {
      console.warn(
        "[contact-api] Resend email delivery is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL as Cloudflare Worker secrets."
      );
    }

    return NextResponse.json(
      {
        ok: false,
        message: emailResult.notConfigured
          ? "Your inquiry passed validation, but online email delivery is temporarily unavailable while our mail service setup is finalized. Please try again shortly."
          : emailResult.error || "Unable to send your inquiry at this moment.",
      },
      { status: emailResult.notConfigured ? 503 : 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      message:
        "Thank you for contacting SAIVORA TECHNOLOGIES. Your inquiry has been sent successfully, and our team will respond shortly.",
    },
    { status: 200 }
  );
}
