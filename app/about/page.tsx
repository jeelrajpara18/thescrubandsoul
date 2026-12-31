import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckCircleIcon,
  RulerIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
} from "@/components/Icons";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
  TextReveal,
} from "@/components/MotionPrimitives";
import { BRAND, PRODUCT_CATEGORIES, PRODUCT_GROUPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about The Scrub Soul, an Ahmedabad-based supplier of hospital linen, OT gowns, scrub suits, doctor coats, patient gowns, surgical drapes, and custom ward textiles.",
};

const VALUES = [
  {
    icon: ShieldCheckIcon,
    title: "Hygiene-First Selection",
    description:
      "Every textile in our range is chosen for cleanliness, easy laundering, and reliable performance across operating theatres and patient wards.",
  },
  {
    icon: SparklesIcon,
    title: "Comfort for Staff & Patients",
    description:
      "Breathable cotton weaves and thoughtful tailoring help surgeons, nurses, and patients stay comfortable throughout long shifts and recovery stays.",
  },
  {
    icon: RulerIcon,
    title: "Custom Fit & Hospital Identity",
    description:
      "From department colour-coding to custom drape measurements and embroidered hospital logos, we adapt our products to your facility.",
  },
  {
    icon: TruckIcon,
    title: "Dependable Bulk Fulfilment",
    description:
      "Clear communication, consistent fabric batches, and organized packaging from our office on S.G. Road, Ahmedabad.",
  },
];

const DEPARTMENTS = [
  "Operation Theatres (OT)",
  "ICUs & Critical Care Units",
  "General & Private Wards",
  "Maternity & Gynaecology",
  "Ophthalmology & Cath Labs",
  "Outpatient Clinics (OPD)",
  "Nursing Homes",
  "Diagnostic & Pathology Labs",
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Share Requirement",
    description:
      "Send us the product categories, colour codes, sizes, and approximate quantities via our Enquiry form, phone, or WhatsApp.",
  },
  {
    step: "02",
    title: "Confirm Specifications",
    description:
      "We verify reusable vs. disposable options, waterproof finishes, exact dimensions, and department-wise fabric preferences.",
  },
  {
    step: "03",
    title: "Customization & Branding",
    description:
      "Optional hospital logo embroidery, tailored sizing, and matched colour batches prepared cleanly for your facility.",
  },
  {
    step: "04",
    title: "Dispatch & Support",
    description:
      "Organized bulk dispatch and ongoing repeat-order support so your hospital linen inventory stays effortlessly stocked.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Page header */}
      <section className="border-b border-border bg-gradient-to-b from-surface to-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn immediate y={12} delay={0}>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/20 bg-brand-blue-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
              <BuildingIcon className="h-3.5 w-3.5" />
              About {BRAND.name}
            </span>
          </FadeIn>
          <TextReveal
            as="h1"
            delay={0.08}
            stagger={0.045}
            text="Dependable hospital linen crafted for modern healthcare teams."
            className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl"
          />
          <FadeIn immediate y={14} delay={0.34}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Based in Ahmedabad, Gujarat,{" "}
              <strong className="font-semibold text-foreground">
                {BRAND.name}
              </strong>{" "}
              specializes in supplying hospitals, clinics, and nursing homes
              with consistent, comfortable, and customization-ready medical
              linen across every clinical department.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story split */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-surface shadow-lg shadow-brand-blue/5">
              <Image
                src="/images/about-quality-fabric.jpg"
                alt="Close-up of breathable medical-grade cotton twill and surgical linen fabrics with precision double-stitching"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
              Our Focus
            </span>
            <TextReveal
              as="h2"
              immediate={false}
              stagger={0.04}
              text="Built around daily hospital realities."
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            />
            <p className="mt-4 text-base leading-relaxed text-muted">
              Hospital textiles work harder than ordinary apparel. Scrub suits
              are worn through twelve-hour shifts; surgical drapes must cover
              exact operating dimensions; ward bedsheets and patient gowns must
              stay soft wash after wash.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              That is why {BRAND.name} brings together{" "}
              <span className="font-semibold text-foreground tabular-nums">
                {PRODUCT_CATEGORIES.length} core product categories
              </span>{" "}
              and{" "}
              <span className="font-semibold text-foreground tabular-nums">
                {PRODUCT_GROUPS.length} dedicated products
              </span>{" "}
              — giving procurement teams a single, responsive partner for both
              reusable cotton linens and single-use disposable essentials.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {DEPARTMENTS.map((dept) => (
                <div
                  key={dept}
                  className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                >
                  <CheckCircleIcon className="h-4 w-4 shrink-0 text-brand-green" />
                  {dept}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Core values */}
      <section className="border-y border-border bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              Why Partner With Us
            </span>
            <TextReveal
              as="h2"
              immediate={false}
              stagger={0.04}
              text="Standards that guide every order."
              className="mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            />
          </FadeIn>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <StaggerItem
                  key={val.title}
                  className="rounded-2xl border border-border bg-white p-6 shadow-sm"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-green-soft text-brand-green">
                    <Icon className="h-5 w-5" />
                  </div>
                  <TextReveal
                    as="h3"
                    immediate={false}
                    stagger={0.035}
                    text={val.title}
                    className="mt-5 font-sans text-base font-bold text-foreground"
                  />
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {val.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 4-step workflow */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
              Simple Procurement
            </span>
            <TextReveal
              as="h2"
              immediate={false}
              stagger={0.04}
              text="How custom & bulk orders work."
              className="mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            />
          </FadeIn>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem
                key={item.step}
                className="relative flex flex-col rounded-2xl border border-border bg-surface/60 p-6"
              >
                <span className="font-sans text-3xl font-extrabold text-brand-blue/25 tabular-nums">
                  {item.step}
                </span>
                <TextReveal
                  as="h3"
                  immediate={false}
                  stagger={0.035}
                  text={item.title}
                  className="mt-3 font-sans text-base font-bold text-foreground"
                />
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeIn>
            <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-surface p-8 lg:p-10">
              <div>
                <TextReveal
                  as="h3"
                  immediate={false}
                  stagger={0.04}
                  text="Have a custom specification or hospital tender?"
                  className="font-sans text-2xl font-bold text-foreground"
                />
                <p className="mt-1.5 text-sm text-muted">
                  Visit us at {BRAND.fullAddress} or reach our team directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/enquiries"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
                >
                  Send an Enquiry
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface-alt"
                >
                  Contact Details
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
