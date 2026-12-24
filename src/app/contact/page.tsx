import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { getConfiguredSocials, getWhatsappUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SAIVORA TECHNOLOGIES to discuss your website, software, web application, mobile app, e-commerce, or AI integration project.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const whatsappUrl = getWhatsappUrl();
  const socials = getConfiguredSocials();
  const hasDirectContact = Boolean(
    siteConfig.contact.email || whatsappUrl || siteConfig.contact.location || socials.length > 0
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Build Something Great Together."
        description="Tell us about your requirements. Our team will review your project details and get in touch with you."
      />

      <section className="bg-bg-primary py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-4">
            <div className="card-dark rounded-2xl p-6 sm:p-7">
              <h2 className="text-xl font-bold text-ink-light">Contact Information</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Use the inquiry form to share project details, requirements, and preferred
                timelines.
              </p>

              {hasDirectContact ? (
                <ul className="mt-6 space-y-4 text-sm">
                  {siteConfig.contact.email ? (
                    <li className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky/25 bg-sky/10 text-sky">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-ink-dim">
                          Email
                        </div>
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="break-all font-medium text-ink-light hover:text-sky"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </li>
                  ) : null}

                  {whatsappUrl ? (
                    <li className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky/25 bg-sky/10 text-sky">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-ink-dim">
                          WhatsApp
                        </div>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-ink-light hover:text-sky"
                        >
                          {siteConfig.contact.whatsappDisplay || "Chat on WhatsApp"}
                        </a>
                      </div>
                    </li>
                  ) : null}

                  {siteConfig.contact.location ? (
                    <li className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/12 text-accent-hover">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-ink-dim">
                          Location
                        </div>
                        <p className="font-medium text-ink-light">
                          {siteConfig.contact.location}
                        </p>
                      </div>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <div className="mt-5 rounded-xl border border-[rgba(148,163,184,0.14)] bg-bg-secondary p-4 text-xs leading-relaxed text-ink-muted">
                  Please use the inquiry form to reach our team directly. Official email,
                  WhatsApp, and social profile links will appear here once published.
                </div>
              )}

              {socials.length > 0 ? (
                <div className="mt-6 border-t border-[rgba(148,163,184,0.14)] pt-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-ink-dim">
                    Social Profiles
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {socials.map((social) => (
                      <a
                        key={social.key}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-[rgba(148,163,184,0.18)] bg-bg-secondary px-3 py-1.5 text-xs font-semibold text-ink-light transition-colors hover:border-sky/50 hover:text-sky"
                      >
                        {social.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="gradient-border-panel p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-sky-soft">
                <Clock className="h-4 w-4" aria-hidden="true" />
                What Happens Next?
              </div>
              <ol className="mt-4 space-y-3 text-sm text-ink-muted">
                <li className="flex gap-2.5">
                  <span className="font-bold text-sky">1.</span>
                  <span>We review your message and project requirements.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-sky">2.</span>
                  <span>We follow up with clarifying questions or next steps.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-sky">3.</span>
                  <span>We outline a transparent scope, timeline, and estimate.</span>
                </li>
              </ol>

              <div className="mt-5 flex items-start gap-2 border-t border-[rgba(148,163,184,0.14)] pt-4 text-xs text-ink-dim">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                <span>Your inquiry details are used only to respond to your request.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
