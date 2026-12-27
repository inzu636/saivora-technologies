import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  footerQuickLinks,
  footerServiceLinks,
  legalLinks,
} from "@/config/navigation";
import { getConfiguredSocials, getWhatsappUrl, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsappUrl();
  const socials = getConfiguredSocials();

  return (
    <footer className="border-t border-[rgba(148,163,184,0.15)] bg-bg-primary text-ink-muted">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Company Info */}
          <div>
            <Link href="/" className="inline-flex items-center" aria-label="SAIVORA TECHNOLOGIES Home">
              <Logo variant="dark" />
            </Link>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-highlight">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              {siteConfig.shortIntro}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-ink-light">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-ink-light">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors hover:text-ink-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-ink-light">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="inline-flex items-start gap-2.5 text-ink-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                <span>{siteConfig.location.full}</span>
              </li>

              <li>
                {siteConfig.contact.phone ? (
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2.5 text-ink-muted transition-colors hover:text-ink-light"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5 text-ink-dim">
                    <Phone className="h-4 w-4 shrink-0 text-sky/75" aria-hidden="true" />
                    <span>{siteConfig.contact.phoneDisplay}</span>
                  </span>
                )}
              </li>

              <li>
                {siteConfig.contact.email ? (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-start gap-2.5 text-ink-muted transition-colors hover:text-ink-light"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                    <span className="break-all">{siteConfig.contact.emailDisplay}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-start gap-2.5 text-ink-dim">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky/75" aria-hidden="true" />
                    <span>{siteConfig.contact.emailDisplay}</span>
                  </span>
                )}
              </li>

              <li>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-ink-muted transition-colors hover:text-[#25D366]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                    <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2.5 text-ink-muted transition-colors hover:text-sky"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                    <span>WhatsApp / Inquiry</span>
                  </Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[rgba(148,163,184,0.12)] pt-7 text-xs text-ink-dim sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-ink-light"
              >
                {link.label}
              </Link>
            ))}
            {socials.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-sky"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
