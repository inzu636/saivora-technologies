import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { getConfiguredSocials, getWhatsappUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SAIVORA TECHNOLOGIES to discuss your website, software, web application, e-commerce, or AI integration project.",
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
        title="Let's Discuss Your Project"
        description="Tell us about your requirements. Our team will get in touch with you."
      />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Info Column */}
          <div className="space-y-6 lg:col-span-4">
            <div className="card-surface rounded-2xl p-6 sm:p-7">
              <h2 className="text-xl font-bold text-ink">Contact Information</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Use the inquiry form to share project details, requirements, and preferred
                timelines.
              </p>

              {hasDirectContact ? (
                <ul className="mt-6 space-y-4 text-sm">
                  {siteConfig.contact.email ? (
                    <li className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal/12 text-teal-dark">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Email
                        </div>
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="font-medium text-ink break-all hover:text-blue"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </li>
                  ) : null}

                  {whatsappUrl ? (
                    <li className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#19A957]/12 text-[#158A47]">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                          WhatsApp
                        </div>
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-ink hover:text-[#158A47]"
                        >
                          {siteConfig.contact.whatsappDisplay || "Chat on WhatsApp"}
                        </a>
                      </div>
                    </li>
                  ) : null}

                  {siteConfig.contact.location ? (
                    <li className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue/10 text-blue">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                          Location
                        </div>
                        <p className="font-medium text-ink">
                          {siteConfig.contact.location}
                        </p>
                      </div>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <div className="mt-5 rounded-xl border border-border-soft bg-surface p-4 text-xs leading-relaxed text-muted">
                  Please use the inquiry form to reach our team directly. Official email,
                  WhatsApp, and social profile links will appear here once published.
                </div>
              )}

              {socials.length > 0 ? (
                <div className="mt-6 border-t border-border-soft pt-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Social Profiles
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {socials.map((social) => (
                      <a
                        key={social.key}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-border-soft bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-teal/50 hover:text-teal-dark"
                      >
                        {social.name}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl border border-white/10 bg-navy p-6 text-pearl">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#75E8DF]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                What Happens Next?
              </div>
              <ol className="mt-4 space-y-3 text-sm text-slate-300">
                <li className="flex gap-2.5">
                  <span className="font-bold text-teal">1.</span>
                  <span>We review your message and project requirements.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-teal">2.</span>
                  <span>We follow up with clarifying questions or next steps.</span>
                </li>
                <li className="flex gap-2.5">
                  <span className="font-bold text-teal">3.</span>
                  <span>We outline a transparent scope, timeline, and estimate.</span>
                </li>
              </ol>

              <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-xs text-slate-300/90">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                <span>
                  Your inquiry details are used only to respond to your request.
                </span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
