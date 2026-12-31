import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FadeIn, TextReveal } from "@/components/MotionPrimitives";
import {
  CheckCircleIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { BRAND } from "@/lib/data";

export const metadata: Metadata = {
  title: "Enquiries",
  description:
    "Request bulk pricing or custom hospital linen quotations from The Scrub Soul. Enquire about OT gowns, scrub suits, doctor coats, patient gowns, drape sheets, bedsheets, and curtains.",
};

function FormFallback() {
  return (
    <div className="rounded-3xl border border-border bg-white p-10 text-center text-sm text-muted">
      Loading enquiry form…
    </div>
  );
}

export default function EnquiriesPage() {
  return (
    <div className="bg-surface/40">
      <section className="border-b border-border bg-gradient-to-b from-surface to-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn immediate y={12} delay={0}>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
              Bulk Orders &amp; Custom Quotes
            </span>
          </FadeIn>
          <TextReveal
            as="h1"
            delay={0.08}
            stagger={0.05}
            text="Enquiries & Customization Requests"
            className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
          />
          <FadeIn immediate y={14} delay={0.3}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Share your department requirements, sizes, preferred colours, or
              estimated quantities — we supply hospitals, clinics, nursing homes,
              and diagnostic centres with tailored pricing.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Form column */}
          <div className="lg:col-span-8">
            <Suspense fallback={<FormFallback />}>
              <EnquiryForm />
            </Suspense>
          </div>

          {/* Direct contact sidebar */}
          <aside className="flex flex-col gap-6 lg:col-span-4">
            <div className="rounded-3xl bg-[#07192B] p-7 text-white shadow-lg">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7BE3B6]">
                Prefer Direct Contact?
              </span>
              <TextReveal
                as="h2"
                immediate={false}
                stagger={0.04}
                text="Speak directly with our team"
                className="mt-2 font-sans text-xl font-bold"
              />
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Have urgent OT linen needs or want to share a tender list? Reach
                us instantly by phone, WhatsApp, or email.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 font-semibold text-white tabular-nums transition-colors hover:bg-white/15"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0 text-[#4CD49A]" />
                  {BRAND.phoneDisplay}
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 font-medium text-white transition-colors hover:bg-white/15"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-[#4CD49A]" />
                  <span className="break-all">{BRAND.email}</span>
                </a>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                    "Hello The Scrub Soul, I have a bulk enquiry for hospital linen."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="mt-6 flex items-start gap-2.5 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-300">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#4CD49A]" />
                <span>{BRAND.fullAddress}</span>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-white p-7 shadow-sm">
              <TextReveal
                as="h3"
                immediate={false}
                stagger={0.04}
                text="What we can customize"
                className="font-sans text-base font-bold text-foreground"
              />
              <ul className="mt-4 space-y-3 text-sm text-muted">
                {[
                  "Hospital logo embroidery & department tags",
                  "Non-standard drape, sheet & curtain sizes",
                  "Colour-coded scrubs and nurse uniforms",
                  "Reusable cotton & waterproof options",
                  "Disposable patient & ward linen packs",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
