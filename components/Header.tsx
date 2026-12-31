"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BRAND, NAV_LINKS } from "@/lib/data";
import { MenuIcon, PhoneIcon, XIcon } from "./Icons";
import { EASE_OUT } from "./MotionPrimitives";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/95 backdrop-blur-md">
      <div className="hidden border-b border-border/60 bg-surface md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs text-muted lg:px-8">
          <p className="font-medium tracking-wide text-foreground/80">
            Hospital-Grade Linen &amp; Custom Medical Apparel
          </p>
          <div className="flex items-center gap-5 tabular-nums">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-foreground/80 transition-colors hover:text-brand-blue"
            >
              <PhoneIcon className="h-3.5 w-3.5 text-brand-green" />
              {BRAND.phoneDisplay}
            </a>
            <span className="h-3 w-px bg-border" aria-hidden="true" />
            <a
              href={`mailto:${BRAND.email}`}
              className="font-medium text-foreground/80 transition-colors hover:text-brand-blue"
            >
              {BRAND.email}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8 overflow-hidden">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label={`${BRAND.name} Home`}
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-12 w-12 lg:h-20 lg:w-20">
            <Image
              src="/logo.png"
              alt="The Scrub Soul logo"
              fill
              className="object-contain"
            />
          </div>
          {/* <div className="flex flex-col leading-none">
            <span className="font-sans text-[15px] font-bold tracking-tight text-foreground sm:text-base">
              The Scrub Soul
            </span>
            <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-green">
              Hospital Linen
            </span>
          </div> */}
        </Link>
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-brand-blue"
                    : "text-foreground/80 hover:bg-surface hover:text-brand-blue"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-brand-blue-soft"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/enquiries"
            className="hidden items-center justify-center rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-blue-dark active:scale-[0.98] sm:inline-flex whitespace-nowrap"
          >
            Request Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:bg-surface lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <XIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation panel */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
              aria-label="Mobile Navigation"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-brand-blue-soft text-brand-blue"
                        : "text-foreground hover:bg-surface"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-3 border-t border-border pt-4">
                <Link
                  href="/enquiries"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
                >
                  Request Bulk Quote
                </Link>
                <a
                  href={BRAND.phoneHref}
                  className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground tabular-nums hover:bg-surface"
                >
                  <PhoneIcon className="h-4 w-4 text-brand-green" />
                  {BRAND.phoneDisplay}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
