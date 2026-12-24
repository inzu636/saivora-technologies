import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  footerIndustryLinks,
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
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center" aria-label="SAIVORA TECHNOLOGIES Home">
              <Logo variant="dark" />
            </Link>
            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {siteConfig.shortIntro}
            </p>

            {socials.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-lg border border-[rgba(148,163,184,0.18)] bg-bg-secondary px-3 py-1.5 text-xs font-medium text-ink-light transition-colors hover:border-sky/50 hover:text-sky"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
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

          {/* Services */}
          <div className="lg:col-span-2">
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

          {/* Industries */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-ink-light">
              Industries
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerIndustryLinks.map((link) => (
                <li key={link.label}>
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

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-semibold uppercase tracking-[0.16em] text-ink-light">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.contact.email ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-start gap-2 text-ink-muted transition-colors hover:text-ink-light"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                    <span className="break-all">{siteConfig.contact.email}</span>
                  </a>
                </li>
              ) : null}

              {whatsappUrl ? (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-ink-muted transition-colors hover:text-sky"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </li>
              ) : null}

              {siteConfig.contact.location ? (
                <li className="inline-flex items-start gap-2 text-ink-muted">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <span>{siteConfig.contact.location}</span>
                </li>
              ) : null}

              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-medium text-sky transition-colors hover:text-sky-soft"
                >
                  Start a project
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[rgba(148,163,184,0.12)] pt-8 text-xs text-ink-dim sm:flex-row sm:items-center">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
