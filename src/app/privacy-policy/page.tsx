import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft Privacy Policy explaining how SAIVORA TECHNOLOGIES handles information submitted through its website contact form.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Privacy Policy"
        description={`How ${siteConfig.companyName} handles information collected through this website.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="bg-bg-primary py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            role="note"
            className="mb-10 flex items-start gap-3 rounded-2xl border border-amber-400/25 bg-amber-500/[0.08] px-5 py-4 text-sm text-amber-100"
          >
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="text-amber-200">Draft Notice:</strong> This Privacy Policy
              is a general draft template provided for launch readiness. It should be
              reviewed and adapted by qualified business or legal counsel prior to formal
              publication.
            </p>
          </div>

          <div className="space-y-9 text-[15px] leading-relaxed text-ink-muted">
            <section>
              <h2 className="text-xl font-bold text-ink-light">1. Information We Collect</h2>
              <p className="mt-3">
                When you voluntarily submit our contact inquiry form, we collect the
                information you enter, which may include your full name, email address,
                phone number, optional company name, selected service, optional estimated
                budget, and project message.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">
                2. How Information Is Used
              </h2>
              <p className="mt-3">
                Submitted details are used solely to review your inquiry, communicate with
                you regarding requested services, prepare project discussions or proposals,
                and maintain basic security against automated spam.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">3. Email Communication</h2>
              <p className="mt-3">
                Inquiries submitted through our website are delivered to our configured
                company email inbox using a third-party transactional email service
                (Resend). We do not send unsolicited bulk marketing emails based solely on
                a one-time project inquiry.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">
                4. Data Protection &amp; Storage
              </h2>
              <p className="mt-3">
                We apply reasonable technical measures such as server-side input
                validation, honeypot filtering, and rate limiting. In the initial phase of
                this website, inquiry submissions are forwarded by email rather than stored
                in a public website database. No internet transmission can be guaranteed
                completely error-free or immune to unauthorized access.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">5. Third-Party Services</h2>
              <p className="mt-3">
                This website may rely on infrastructure and service providers such as
                hosting (Cloudflare Workers), email delivery (Resend), and optional
                external links such as WhatsApp or social media profiles. Any information
                you share directly on third-party platforms is governed by those
                providers&apos; respective privacy policies.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">6. Cookies &amp; Analytics</h2>
              <p className="mt-3">
                If analytics tools (such as Google Analytics or Google Search Console) are
                configured in the future, they may use cookies or similar technologies to
                measure aggregated site performance and traffic patterns. This policy
                should be updated if optional analytics or advertising cookies are enabled.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">
                7. Your Choices &amp; Rights
              </h2>
              <p className="mt-3">
                Depending on your jurisdiction, you may request access to, correction of,
                or deletion of personal information you have previously submitted via email
                inquiry, subject to applicable legal and operational requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">8. Contact Information</h2>
              <p className="mt-3">
                If you have questions regarding this Privacy Policy or how your inquiry
                information is handled, please reach out through our{" "}
                <Link href="/contact" className="font-semibold text-sky hover:underline">
                  Contact Page
                </Link>
                {siteConfig.contact.email ? (
                  <>
                    {" "}
                    or email{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-semibold text-sky hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                    .
                  </>
                ) : (
                  "."
                )}
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
