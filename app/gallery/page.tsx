import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { FadeIn, TextReveal } from "@/components/MotionPrimitives";
import { GalleryShowcase } from "@/components/GalleryShowcase";
import { BRAND } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse the visual gallery of The Scrub Soul hospital linens: OT gowns, scrub suits, doctor coats, patient gowns, drape sheets, ward bedsheets, privacy curtains, aprons, nurse uniforms, and blankets.",
};

export default function GalleryPage() {
  return (
    <div className="bg-surface/40">
      <section className="border-b border-border bg-gradient-to-b from-surface to-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn immediate y={12} delay={0}>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
              Product &amp; Fabric Gallery
            </span>
          </FadeIn>
          <TextReveal
            as="h1"
            delay={0.08}
            stagger={0.05}
            text="Visual Showcase of Our Linen Range"
            className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
          />
          <FadeIn immediate y={14} delay={0.32}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Click any image to view it full-screen. Every line shown below can
              be supplied by {BRAND.name} in standard or custom hospital sizes and
              colour palettes.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryShowcase />

          <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-border bg-white p-8 shadow-sm sm:flex-row sm:items-center">
            <div>
              <TextReveal
                as="h2"
                immediate={false}
                stagger={0.04}
                text="Like what you see? Request fabric & colour samples."
                className="font-sans text-xl font-bold text-foreground"
              />
              <p className="mt-1 text-sm text-muted">
                Reach out to discuss custom colours, logo embroidery, or bulk
                hospital supply schedules.
              </p>
            </div>
            <Link
              href="/enquiries"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
            >
              Enquire Now
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
