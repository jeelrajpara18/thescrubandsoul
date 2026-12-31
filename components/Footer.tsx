import Image from "next/image";
import Link from "next/link";
import { BRAND, NAV_LINKS, PRODUCT_CATEGORIES } from "@/lib/data";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import { TextReveal } from "./MotionPrimitives";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#07192B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-white px-5 py-3 shadow-sm transition-opacity hover:opacity-95"
              aria-label={`${BRAND.name} Home`}
            >
              <Image
                src="/logo.png"
                alt="The Scrub Soul logo"
                width={800}
                height={500}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Dedicated supplier of hospital-grade linens, OT apparel, surgical
              drape sheets, patient gowns, and custom-sized ward textiles for
              hospitals, clinics, and diagnostic centres.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                  "Hello The Scrub Soul, I would like to enquire about hospital linen."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-green px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-green-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Us
              </a>
              <Link
                href="/enquiries"
                className="inline-flex items-center rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                Custom Enquiry
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <TextReveal
              as="h3"
              immediate={false}
              stagger={0.04}
              text="Navigation"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400"
            />
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product categories */}
          <div className="lg:col-span-3">
            <TextReveal
              as="h3"
              immediate={false}
              stagger={0.04}
              text="Product Range"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400"
            />
            <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {PRODUCT_CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-sm font-medium text-[#70B5FF] transition-colors hover:text-white"
                >
                  View all 9 categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <TextReveal
              as="h3"
              immediate={false}
              stagger={0.04}
              text="Contact Us"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400"
            />
            <ul className="mt-4 space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4CD49A]" />
                <span>
                  {BRAND.addressLine1}, {BRAND.addressLine2},{" "}
                  {BRAND.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-3 tabular-nums">
                <PhoneIcon className="h-4 w-4 shrink-0 text-[#4CD49A]" />
                <a
                  href={BRAND.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MailIcon className="h-4 w-4 shrink-0 text-[#4CD49A]" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <p>For any customization in sizes, fabrics, or logos — contact us.</p>
        </div>
      </div>
    </footer>
  );
}
