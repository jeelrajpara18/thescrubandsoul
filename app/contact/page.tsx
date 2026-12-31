import type { Metadata } from "next";
import Link from "next/link";
import { ContactFaq } from "@/components/ContactFaq";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
  TextReveal,
} from "@/components/MotionPrimitives";
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { BRAND } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact The Scrub Soul at 608-The Ridge, Iskcon Cross Road, S.G. Road, Ahmedabad-380054. Call +91-9601134399 or email info@thescrubsoul.com for hospital linen orders.",
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      {/* Header */}
      <section className="border-b border-border bg-gradient-to-b from-surface to-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn immediate y={12} delay={0}>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              Get in Touch
            </span>
          </FadeIn>
          <TextReveal
            as="h1"
            delay={0.08}
            stagger={0.055}
            text={`Contact ${BRAND.name}`}
            className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
          />
          <FadeIn immediate y={14} delay={0.3}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Reach our Ahmedabad office for product catalogues, fabric samples,
              bulk hospital orders, or custom linen enquiries.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid immediate className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <StaggerItem className="flex">
              <a
                href={BRAND.phoneHref}
                className="group flex w-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Call Us
                </span>
                <span className="mt-1.5 font-sans text-base font-bold text-foreground tabular-nums group-hover:text-brand-blue">
                  {BRAND.phoneDisplay}
                </span>
                <span className="mt-1 text-xs text-muted">Direct sales &amp; support</span>
              </a>
            </StaggerItem>

            <StaggerItem className="flex">
              <a
                href={`mailto:${BRAND.email}`}
                className="group flex w-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                  <MailIcon className="h-5 w-5" />
                </div>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Email
                </span>
                <span className="mt-1.5 break-all font-sans text-sm font-bold text-foreground group-hover:text-brand-blue">
                  {BRAND.email}
                </span>
                <span className="mt-1 text-xs text-muted">Quotes &amp; tender lists</span>
              </a>
            </StaggerItem>

            <StaggerItem className="flex">
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                  "Hello The Scrub Soul, I would like to connect regarding hospital linen."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-green/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green">
                  <WhatsAppIcon className="h-5 w-5" />
                </div>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  WhatsApp
                </span>
                <span className="mt-1.5 font-sans text-base font-bold text-foreground tabular-nums group-hover:text-brand-green">
                  {BRAND.phoneDisplay}
                </span>
                <span className="mt-1 text-xs text-muted">Quick product queries</span>
              </a>
            </StaggerItem>

            <StaggerItem className="flex">
              <a
                href={BRAND.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green">
                  <MapPinIcon className="h-5 w-5" />
                </div>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                  Office Address
                </span>
                <span className="mt-1.5 font-sans text-sm font-bold leading-snug text-foreground group-hover:text-brand-blue">
                  {BRAND.addressLine1}, {BRAND.addressLine2}
                </span>
                <span className="mt-1 text-xs text-muted">{BRAND.cityStatePin}</span>
              </a>
            </StaggerItem>
          </StaggerGrid>

          {/* Map & FAQ split */}
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            {/* Map */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
                    Location
                  </span>
                  <TextReveal
                    as="h2"
                    immediate={false}
                    stagger={0.04}
                    text="Find Us on S.G. Road, Ahmedabad"
                    className="mt-1.5 font-sans text-2xl font-bold text-foreground"
                  />
                </div>
                <a
                  href={BRAND.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
                >
                  Open Maps
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-5 flex-1 overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
                <iframe
                  title="The Scrub Soul location map – Iskcon Cross Road, S.G. Road, Ahmedabad"
                  src={BRAND.mapsEmbedUrl}
                  className="h-80 w-full border-0 lg:h-full lg:min-h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* FAQ */}
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
                Common Questions
              </span>
              <TextReveal
                as="h2"
                immediate={false}
                stagger={0.04}
                text="Quick Answers Before You Order"
                className="mt-1.5 font-sans text-2xl font-bold text-foreground"
              />
              <div className="mt-5">
                <ContactFaq />
              </div>

              <div className="mt-6 rounded-2xl border border-brand-blue/20 bg-brand-blue-soft/60 p-6">
                <TextReveal
                  as="h3"
                  immediate={false}
                  stagger={0.04}
                  text="Need a custom quote for your hospital?"
                  className="font-sans text-base font-bold text-foreground"
                />
                <p className="mt-1 text-sm text-muted">
                  Use our structured enquiry form to pick categories, sizes, and
                  quantities in under a minute.
                </p>
                <Link
                  href="/enquiries"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
                >
                  Go to Enquiries
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
