import type { Metadata } from "next";
import {
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { getConfiguredSocials, getWhatsappUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact SAIVORA TECHNOLOGIES in Malika Sanjay Nagar, Malad East, Mumbai, Maharashtra, India. Share your project requirements for websites, software, web apps, mobile apps, and AI automation.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const whatsappUrl = getWhatsappUrl();
  const socials = getConfiguredSocials();
  const telHref = siteConfig.contact.phone
    ? `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`
    : null;
  const mailHref = siteConfig.contact.email
    ? `mailto:${siteConfig.contact.email}`
    : null;

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Talk About Your Project"
        description="Have an idea or looking for the right technology partner? Tell us about your requirements. Let's discuss how we can help."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-bg-primary py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Column — Contact Info + Quick Action Buttons + Google Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="card-dark rounded-2xl p-6 sm:p-7">
              <h2 className="text-xl font-bold text-ink-light">Contact Information</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Reach out using any available channel below or send a detailed inquiry
                through the form.
              </p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/12 text-highlight">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
                      Company
                    </div>
                    <p className="font-semibold text-ink-light">{siteConfig.companyName}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky/25 bg-sky/10 text-sky">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
                      Location
                    </div>
                    <p className="font-medium text-ink-light">{siteConfig.location.full}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky/25 bg-sky/10 text-sky">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
                      Phone
                    </div>
                    {telHref ? (
                      <a href={telHref} className="font-medium text-ink-light hover:text-sky">
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-ink-dim">
                        {siteConfig.contact.phoneDisplay}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky/25 bg-sky/10 text-sky">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
                      Email
                    </div>
                    {mailHref ? (
                      <a
                        href={mailHref}
                        className="break-all font-medium text-ink-light hover:text-sky"
                      >
                        {siteConfig.contact.emailDisplay}
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-ink-dim">
                        {siteConfig.contact.emailDisplay}
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#25D366]/30 bg-[#25D366]/10 text-[#6EE79E]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
                      WhatsApp
                    </div>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink-light hover:text-[#6EE79E]"
                      >
                        {siteConfig.contact.whatsappDisplay}
                      </a>
                    ) : (
                      <p className="font-mono text-xs text-ink-dim">
                        {siteConfig.contact.whatsappDisplay}
                      </p>
                    )}
                  </div>
                </li>
              </ul>

              {/* Direct Action Buttons */}
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {telHref ? (
                  <a
                    href={telHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.2)] bg-bg-secondary px-3 py-2.5 text-xs font-semibold text-ink-light transition-colors hover:border-sky/50 hover:text-sky"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call Now
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="Configure NEXT_PUBLIC_CONTACT_PHONE to enable"
                    className="inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.12)] bg-bg-secondary/60 px-3 py-2.5 text-xs font-semibold text-ink-dim"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call Now
                  </span>
                )}

                {mailHref ? (
                  <a
                    href={mailHref}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.2)] bg-bg-secondary px-3 py-2.5 text-xs font-semibold text-ink-light transition-colors hover:border-sky/50 hover:text-sky"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email Us
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="Configure NEXT_PUBLIC_CONTACT_EMAIL to enable"
                    className="inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.12)] bg-bg-secondary/60 px-3 py-2.5 text-xs font-semibold text-ink-dim"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email Us
                  </span>
                )}

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 px-3 py-2.5 text-xs font-semibold text-[#6EE79E] transition-colors hover:bg-[#25D366]/25"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="Configure WHATSAPP_NUMBER in src/config/site.ts to enable"
                    className="inline-flex cursor-not-allowed items-center justify-center gap-1.5 rounded-lg border border-[rgba(148,163,184,0.12)] bg-bg-secondary/60 px-3 py-2.5 text-xs font-semibold text-ink-dim"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </span>
                )}
              </div>

              {socials.length > 0 ? (
                <div className="mt-6 border-t border-[rgba(148,163,184,0.14)] pt-5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-dim">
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

            {/* Live Google Maps Embed — Malika Sanjay Nagar, Malad East, Mumbai, Maharashtra, India */}
            <div className="card-dark overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/10] w-full bg-bg-secondary">
                <iframe
                  title="SAIVORA TECHNOLOGIES location — Malika Sanjay Nagar, Malad East, Mumbai, Maharashtra, India"
                  src={siteConfig.location.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="text-sm font-semibold text-ink-light">
                    Malika Sanjay Nagar, Malad East
                  </div>
                  <div className="text-xs text-ink-muted">Mumbai, Maharashtra, India</div>
                </div>
                <a
                  href={siteConfig.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-sky/35 bg-sky/10 px-4 py-2 text-xs font-semibold text-sky-soft transition-colors hover:bg-sky/20"
                >
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5 px-1 text-xs text-ink-dim">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
              <span>Your inquiry is validated securely and used only to respond to you.</span>
            </div>
          </div>

          {/* Right Column — Working Resend-backed Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
