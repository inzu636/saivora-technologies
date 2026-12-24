"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { mainNavItems } from "@/config/navigation";
import { servicesData } from "@/config/services";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setDropdownOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-[rgba(148,163,184,0.15)] bg-bg-primary/82 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="SAIVORA TECHNOLOGIES Home"
          className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-sky"
          onClick={() => setMobileOpen(false)}
        >
          <Logo variant="dark" priority className="h-8 sm:h-9" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 xl:flex">
          {mainNavItems.map((item) => {
            const active = isActive(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropdownOpen}
                    aria-haspopup="menu"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={cn(
                      "relative inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors duration-200",
                      active || dropdownOpen
                        ? "text-ink-light"
                        : "text-ink-muted hover:text-ink-light"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        dropdownOpen && "rotate-180 text-sky"
                      )}
                      aria-hidden="true"
                    />
                    {active ? (
                      <motion.span
                        layoutId="activeNavDot"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-gradient-to-r from-sky to-accent"
                      />
                    ) : null}
                  </button>

                  <AnimatePresence>
                    {dropdownOpen ? (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute top-full left-1/2 mt-2 w-[540px] -translate-x-1/2 rounded-2xl border border-[rgba(148,163,184,0.18)] bg-bg-secondary/96 p-3 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                      >
                        <div className="grid grid-cols-2 gap-1.5">
                          {servicesData.map((service) => (
                            <Link
                              key={service.id}
                              href={`/services#${service.id}`}
                              role="menuitem"
                              onClick={() => setDropdownOpen(false)}
                              className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-white/[0.05]"
                            >
                              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.15)] bg-bg-card text-sky transition-colors group-hover:border-accent/45 group-hover:text-ink-light">
                                <Icon name={service.icon} className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="text-[13px] font-semibold text-ink-light">
                                  {service.shortTitle}
                                </div>
                                <div className="mt-0.5 line-clamp-1 text-[11px] text-ink-dim">
                                  {service.features[0]}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2.5 flex items-center justify-between border-t border-[rgba(148,163,184,0.12)] px-2.5 pt-2.5 text-xs">
                          <Link
                            href="/services"
                            onClick={() => setDropdownOpen(false)}
                            className="inline-flex items-center gap-1 font-medium text-sky hover:text-sky-soft"
                          >
                            All Services Overview
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          <Link
                            href="/solutions"
                            onClick={() => setDropdownOpen(false)}
                            className="font-medium text-ink-muted hover:text-ink-light"
                          >
                            Business Solutions →
                          </Link>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors duration-200",
                  active ? "text-ink-light" : "text-ink-muted hover:text-ink-light"
                )}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="activeNavDot"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full bg-gradient-to-r from-sky to-accent"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-[13.5px] font-medium text-white shadow-[0_0_0_1px_rgba(99,102,241,0.5),0_8px_22px_-8px_rgba(99,102,241,0.75)] transition-all duration-200 hover:bg-accent-hover"
          >
            Get a Free Consultation
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile / Tablet Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(148,163,184,0.2)] bg-white/[0.04] text-ink-light transition-colors hover:bg-white/[0.09] xl:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[rgba(148,163,184,0.15)] bg-bg-secondary/98 backdrop-blur-xl xl:hidden"
          >
            <div className="mx-auto max-h-[calc(100vh-76px)] max-w-7xl space-y-1 overflow-y-auto px-4 py-4 sm:px-6">
              {mainNavItems.map((item) => {
                const active = isActive(item.href);

                if (item.hasDropdown) {
                  return (
                    <div key={item.href}>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-4 py-3 text-[15px] font-medium transition-colors",
                          active
                            ? "border border-accent/35 bg-white/[0.05] text-ink-light"
                            : "text-ink-muted hover:bg-white/[0.04] hover:text-ink-light"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            mobileServicesOpen && "rotate-180 text-sky"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileServicesOpen ? (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden pl-4"
                          >
                            <div className="mt-1 space-y-1 border-l border-[rgba(148,163,184,0.15)] pl-3">
                              <Link
                                href="/services"
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md px-3 py-2 text-sm font-medium text-sky hover:bg-white/[0.04]"
                              >
                                All Services
                              </Link>
                              {servicesData.map((service) => (
                                <Link
                                  key={service.id}
                                  href={`/services#${service.id}`}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-md px-3 py-2 text-sm text-ink-muted hover:bg-white/[0.04] hover:text-ink-light"
                                >
                                  {service.shortTitle}
                                </Link>
                              ))}
                              <Link
                                href="/solutions"
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-md px-3 py-2 text-sm font-medium text-ink-light hover:bg-white/[0.04]"
                              >
                                Business Solutions
                              </Link>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-4 py-3 text-[15px] font-medium transition-colors",
                      active
                        ? "border border-accent/35 bg-white/[0.05] text-ink-light"
                        : "text-ink-muted hover:bg-white/[0.04] hover:text-ink-light"
                    )}
                  >
                    <span>{item.label}</span>
                    {active ? (
                      <span className="h-2 w-2 rounded-full bg-sky" aria-hidden="true" />
                    ) : null}
                  </Link>
                );
              })}

              <div className="pt-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-[15px] font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  Get a Free Consultation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
