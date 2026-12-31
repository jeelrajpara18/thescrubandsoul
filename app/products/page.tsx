import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRightIcon, LayersIcon } from "@/components/Icons";
import { FadeIn, TextReveal } from "@/components/MotionPrimitives";
import { ProductsCatalog } from "@/components/ProductsCatalog";
import { BRAND, PRODUCT_CATEGORIES, PRODUCT_GROUPS, PRODUCTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore The Scrub Soul hospital linen catalogue: OT gowns, scrub suits, doctor coats, patient gowns, surgical drape sheets, bedsheets, cubicle curtains, aprons, nurse uniforms, blankets, and towels.",
};

function CatalogFallback() {
  return (
    <div className="rounded-2xl border border-border bg-white p-8 text-center text-sm text-muted">
      Loading product catalogue…
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="bg-surface/40">
      {/* Page Header */}
      <section className="border-b border-border bg-gradient-to-b from-surface to-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn immediate y={12} delay={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/25 bg-brand-green-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-green-dark">
              <LayersIcon className="h-3.5 w-3.5" />
              {PRODUCT_CATEGORIES.length} Categories · {PRODUCT_GROUPS.length} Products · {PRODUCTS.length} Variants
            </span>
          </FadeIn>
          <TextReveal
            as="h1"
            delay={0.08}
            stagger={0.05}
            text="Hospital Linen & Apparel Catalogue"
            className="mt-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
          />
          <FadeIn immediate y={14} delay={0.3}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Every product line from the {BRAND.name} brochure — select any
              product to open its page and browse available colour, style, and
              size variants.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Interactive catalogue */}
      <section className="py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<CatalogFallback />}>
            <ProductsCatalog />
          </Suspense>

          {/* Customization callout */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border bg-white p-8 shadow-sm sm:flex-row sm:items-center lg:p-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
                Need Custom Dimensions or Branding?
              </span>
              <TextReveal
                as="h2"
                immediate={false}
                stagger={0.04}
                text="We tailor colours, sizing, and hospital logos."
                className="mt-2 font-sans text-2xl font-bold text-foreground"
              />
              <p className="mt-1.5 max-w-xl text-sm text-muted">
                Let us know your required measurements, GSM preference, or
                reusable vs. disposable specification.
              </p>
            </div>
            <Link
              href="/enquiries"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
            >
              Request Custom Quote
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
