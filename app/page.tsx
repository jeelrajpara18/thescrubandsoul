import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  LayersIcon,
  PhoneIcon,
  RulerIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  FadeIn,
  StaggerGrid,
  StaggerItem,
  TextReveal,
} from "@/components/MotionPrimitives";
import {
  BRAND,
  FEATURED_DRAPE_SPECS,
  GALLERY_ITEMS,
  PRODUCT_CATEGORIES,
  PRODUCT_GROUPS,
} from "@/lib/data";

const QUALITY_PILLARS = [
  {
    icon: ShieldCheckIcon,
    title: "Hospital-Grade Hygiene",
    description:
      "Durable cotton, blended, and disposable textiles engineered for sterile workflows and frequent commercial wash cycles.",
  },
  {
    icon: RulerIcon,
    title: "Exact Standard & Custom Sizes",
    description:
      "Precision dimensions across surgical drapes, bedsheets, and cubicle curtains — tailored whenever your department needs a custom fit.",
  },
  {
    icon: SparklesIcon,
    title: "Colour-Coded & Branded",
    description:
      "Department-wise colour options across OT gowns, scrub suits, and nurse uniforms with optional hospital logo embroidery.",
  },
  {
    icon: TruckIcon,
    title: "Reliable Bulk Supply",
    description:
      "Consistent batch matching and responsive dispatch from Ahmedabad for hospitals, nursing homes, clinics, and diagnostic centres.",
  },
];

export default function HomePage() {
  const getCount = (categoryId: string) =>
    PRODUCT_GROUPS.filter((p) => p.categoryId === categoryId).length;

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface via-white to-white">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-blue-soft/70 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-brand-green-soft/60 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-10 sm:px-6 md:py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
          <div className="lg:col-span-6">
            <TextReveal
              as="h1"
              delay={0.08}
              stagger={0.05}
              className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[54px] lg:leading-[1.08]"
              segments={[
                { text: "Hospital Linen Built for" },
                { text: "Care, Comfort", className: "text-brand-blue" },
                { text: "& Clinical Precision." },
              ]}
            />

            <FadeIn immediate y={16} delay={0.34}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                From sterile OT gowns and exact-dimension drape sheets to
                tailored scrub suits, doctor coats, patient gowns, bedsheets,
                and cubicle curtains —{" "}
                <strong className="font-semibold text-foreground">
                  {BRAND.name}
                </strong>{" "}
                equips every department with dependable medical textiles.
              </p>
            </FadeIn>

            <FadeIn immediate y={14} delay={0.2}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-blue-dark active:scale-[0.98]"
                >
                  Explore Products
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="/enquiries"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-white px-6 py-3.5 text-sm font-semibold text-brand-blue transition-colors hover:bg-brand-blue-soft"
                >
                  Request Bulk Quote
                </Link>
              </div>
            </FadeIn>

            <FadeIn immediate y={14} delay={0.26}>
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-7">
                <div>
                  <div className="font-sans text-2xl font-extrabold text-foreground tabular-nums sm:text-3xl">
                    9
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted">
                    Product Categories
                  </div>
                </div>
                <div>
                  <div className="font-sans text-2xl font-extrabold text-foreground tabular-nums sm:text-3xl">
                    {PRODUCT_GROUPS.length}
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted">
                    Core Products
                  </div>
                </div>
                <div>
                  <div className="font-sans text-2xl font-extrabold text-brand-green sm:text-3xl">
                    100%
                  </div>
                  <div className="mt-1 text-xs font-medium text-muted">
                    Custom Sizing Ready
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Hero visual */}
          <div className="lg:col-span-6">
            <FadeIn immediate y={20} delay={0.12}>
              <div className="relative">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-border bg-surface shadow-xl shadow-brand-blue/5">
                  <Image
                    src="/images/hero-hospital-linen.jpg"
                    alt="Neatly folded hospital linens, scrub suits, and breathable cotton bedsheets by The Scrub Soul"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </div>

                {/* Floating specification highlight */}
                <FadeIn
                  immediate
                  y={16}
                  delay={0.32}
                  className="mt-4 flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-lg shadow-slate-900/5 sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs sm:p-5"
                >
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-green">
                    <CheckCircleIcon className="h-4 w-4 shrink-0" />
                    Customization Available
                  </div>
                  <p className="text-sm font-medium leading-snug text-foreground">
                    OT linen, scrub suits, drape sheets, ward bedsheets &amp;
                    privacy curtains tailored to your hospital specifications.
                  </p>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue tabular-nums hover:underline"
                  >
                    <PhoneIcon className="h-3.5 w-3.5" />
                    {BRAND.phoneDisplay}
                  </a>
                </FadeIn>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* QUALITY PILLARS */}
      <section className="border-b border-border bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="flex flex-col">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue-soft text-brand-blue">
                    <Icon className="h-5 w-5" />
                  </div>
                  <TextReveal
                    as="h2"
                    immediate={false}
                    stagger={0.04}
                    text={item.title}
                    className="mt-4 font-sans text-base font-bold text-foreground"
                  />
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* PRODUCT CATEGORIES GRID */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
                <LayersIcon className="h-4 w-4" />
                Complete Brochure Catalogue
              </span>
              <TextReveal
                as="h2"
                immediate={false}
                stagger={0.04}
                text="Every Essential Category Under One Roof"
                className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              />
              <p className="mt-3 text-base text-muted">
                Browse all 9 hospital linen and medical apparel categories
                featured in The Scrub Soul brochure — ready for standard or
                customized bulk orders.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-brand-blue hover:text-brand-blue md:self-auto"
            >
              View All {PRODUCT_GROUPS.length} Products
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </FadeIn>

          <StaggerGrid className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((category) => (
              <StaggerItem key={category.id} className="flex">
                <Link
                  href={`/products?category=${category.id}`}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg hover:shadow-brand-blue/5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-blue shadow-sm backdrop-blur-sm tabular-nums">
                      {getCount(category.id)}{" "}
                      {getCount(category.id) === 1 ? "Product" : "Products"}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-sans text-lg font-bold text-foreground transition-colors group-hover:text-brand-blue">
                        {category.name}
                      </h3>
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-foreground transition-colors group-hover:bg-brand-blue group-hover:text-white">
                        <ArrowRightIcon className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                      {category.description}
                    </p>
                    <div className="mt-4 border-t border-border/70 pt-3 text-xs font-semibold text-brand-green">
                      {category.highlight}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SURGICAL DRAPE & DIMENSION SPECS */}
      <section className="border-y border-border bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <FadeIn className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-blue">
              Standard Specifications
            </span>
            <TextReveal
              as="h2"
              immediate={false}
              stagger={0.04}
              text="Precision Dimensions for OT & Ward Protocols"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            />
            <p className="mt-4 text-base leading-relaxed text-muted">
              Our surgical drape sheets, mortuary bags, and cubicle curtains are
              cut accurately to standard hospital sizes. Need waterproof
              finishes or non-standard measurements? We customize on request.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products?category=hospital-drape-sheet"
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
              >
                Explore Drape Sheets
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/enquiries?category=hospital-drape-sheet"
                className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                Request Custom Size
              </Link>
            </div>
          </FadeIn>

          <div className="lg:col-span-7">
            <StaggerGrid stagger={0.04} className="grid gap-3.5 sm:grid-cols-2">
              {FEATURED_DRAPE_SPECS.map((spec) => (
                <StaggerItem
                  key={spec.name}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/70 px-5 py-4 transition-colors hover:border-brand-blue/40 hover:bg-white"
                >
                  <div>
                    <div className="font-sans text-sm font-bold text-foreground">
                      {spec.name}
                    </div>
                    <div className="mt-0.5 text-xs text-muted">{spec.note}</div>
                  </div>
                  <div className="shrink-0 rounded-lg bg-brand-blue-soft px-3 py-1.5 font-sans text-xs font-bold text-brand-blue tabular-nums">
                    {spec.size}
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
                Visual Showcase
              </span>
              <TextReveal
                as="h2"
                immediate={false}
                stagger={0.04}
                text="Inside The Scrub Soul Collection"
                className="mt-2.5 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              />
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
            >
              Open Full Gallery
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </FadeIn>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.slice(1, 5).map((item) => (
              <StaggerItem key={item.id}>
                <Link
                  href="/gallery"
                  className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-white"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07192B]/80 via-[#07192B]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7BE3B6]">
                      {item.category}
                    </div>
                    <div className="mt-1 font-sans text-sm font-bold">
                      {item.title}
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* CUSTOMIZATION / CTA BAND */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-blue to-[#00346D] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16 lg:px-16">
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-green/25 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                    For Any Customization, Contact Us
                  </span>
                  <TextReveal
                    as="h2"
                    immediate={false}
                    stagger={0.04}
                    text="Ready to equip your hospital with tailored medical linen?"
                    className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl"
                  />
                  <p className="mt-3 text-base leading-relaxed text-blue-100">
                    Share your department requirements, preferred colours, or
                    custom dimensions — our team at Ahmedabad will prepare a
                    clear bulk quotation.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Link
                    href="/enquiries"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-brand-blue transition-all hover:bg-blue-50 active:scale-[0.98] whitespace-nowrap"
                  >
                    Start an Enquiry
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                  <a
                    href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                      "Hello The Scrub Soul, I would like to discuss customized hospital linen requirements."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand-green-dark active:scale-[0.98] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp Now
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
