import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { footerQuickLinks, footerServiceLinks, legalLinks } from "@/config/navigation";
import { getConfiguredSocials, getWhatsappUrl, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = getWhatsappUrl();
  const socials = getConfiguredSocials();

  return (
    <footer className="border-t border-white/10 bg-navy text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Company Introduction */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center" aria-label="SAIVORA TECHNOLOGIES Home">
              <Logo variant="dark" />
            </Link>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300/90">
              {siteConfig.shortIntro}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-pearl">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-teal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-pearl">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-teal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-pearl">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {siteConfig.contact.email ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-teal"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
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
                    className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-teal"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </li>
              ) : null}

              {siteConfig.contact.location ? (
                <li className="inline-flex items-start gap-2.5 text-slate-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <span>{siteConfig.contact.location}</span>
                </li>
              ) : null}

              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-medium text-teal transition-colors hover:text-[#66E1D8]"
                >
                  Send a project inquiry
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>

            {socials.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-teal/50 hover:text-teal"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-pearl"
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
