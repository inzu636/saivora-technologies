import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Draft Terms and Conditions governing access to and use of the SAIVORA TECHNOLOGIES website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description={`Draft terms governing the use of the ${siteConfig.companyName} website and informational content.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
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
              <strong className="text-amber-200">Draft Notice:</strong> These Terms &amp;
              Conditions are a draft starting document and require review by business or
              legal counsel before formal publication.
            </p>
          </div>

          <div className="space-y-9 text-[15px] leading-relaxed text-ink-muted">
            <section>
              <h2 className="text-xl font-bold text-ink-light">1. Website Usage</h2>
              <p className="mt-3">
                By accessing this website, you agree to use it only for lawful purposes and
                in a manner that does not disrupt, damage, or attempt unauthorized access
                to its infrastructure, forms, or APIs.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">2. Service Information</h2>
              <p className="mt-3">
                Descriptions of services, solutions, technologies, and estimated budget
                ranges are provided for general informational purposes only. Submitting an
                inquiry does not constitute a binding contract or guarantee of project
                availability, pricing, or timeline. Formal work begins only under a
                mutually agreed written proposal or agreement.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">
                3. Concept &amp; Demo Portfolio Items
              </h2>
              <p className="mt-3">
                Any portfolio items marked as &ldquo;CONCEPT PROJECT&rdquo; or &ldquo;DEMO
                PROJECT&rdquo; are fictional internal demonstrations created solely to
                illustrate design and development capabilities.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">4. Intellectual Property</h2>
              <p className="mt-3">
                Unless otherwise stated, the website layout, text content, custom graphics,
                SVG logos, and source code presented on this site are the property of{" "}
                {siteConfig.companyName}. You may not reproduce, redistribute, or reuse
                them commercially without prior written permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">5. Third-Party Links</h2>
              <p className="mt-3">
                This website may link to external websites or services (such as WhatsApp,
                social media profiles, or third-party platforms). We do not control and are
                not responsible for the content, availability, or policies of external
                websites.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">
                6. Limitation of Liability
              </h2>
              <p className="mt-3">
                While we aim to keep website content accurate and available, this site is
                provided on an &ldquo;as is&rdquo; basis without warranties of any kind. To
                the extent permitted by applicable law, {siteConfig.companyName} shall not
                be liable for indirect or consequential loss resulting from the use of or
                inability to use this website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">7. Updates to Terms</h2>
              <p className="mt-3">
                We may revise these Terms &amp; Conditions from time to time as services or
                legal requirements evolve. Continued use of the website following updates
                indicates acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink-light">8. Contact Information</h2>
              <p className="mt-3">
                Questions about these Terms &amp; Conditions can be submitted via our{" "}
                <Link href="/contact" className="font-semibold text-sky hover:underline">
                  Contact Page
                </Link>
                {siteConfig.contact.email ? (
                  <>
                    {" "}
                    or by emailing{" "}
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
