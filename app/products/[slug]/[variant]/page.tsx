import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RulerIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { FadeIn, TextReveal } from "@/components/MotionPrimitives";
import {
  BRAND,
  getProductVariantBySlugs,
  PRODUCT_GROUPS,
} from "@/lib/data";

interface VariantPageProps {
  params: Promise<{ slug: string; variant: string }>;
}

export function generateStaticParams() {
  return PRODUCT_GROUPS.flatMap((group) =>
    group.variants.map((variant) => ({
      slug: group.id,
      variant: variant.id,
    }))
  );
}

export async function generateMetadata({
  params,
}: VariantPageProps): Promise<Metadata> {
  const { slug, variant: variantSlug } = await params;
  const result = getProductVariantBySlugs(slug, variantSlug);
  if (!result) {
    return { title: "Variant Not Found" };
  }
  return {
    title: `${result.variant.name} – ${result.group.name}`,
    description: result.variant.description,
  };
}

function VariantDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="h-4 w-48 animate-pulse rounded bg-surface-alt" />
      <div className="mt-6 grid gap-10 rounded-3xl border border-border bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-surface-alt" />
        </div>
        <div className="space-y-4 lg:col-span-6">
          <div className="h-4 w-36 animate-pulse rounded bg-brand-green-soft" />
          <div className="h-10 w-3/4 animate-pulse rounded-xl bg-surface-alt" />
          <div className="h-8 w-44 animate-pulse rounded-full bg-surface-alt" />
          <div className="h-4 w-full animate-pulse rounded bg-surface-alt" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-surface-alt" />
          <div className="flex gap-3 pt-4">
            <div className="h-12 w-52 animate-pulse rounded-full bg-brand-blue-soft" />
            <div className="h-12 w-36 animate-pulse rounded-full bg-surface-alt" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function VariantDetailContent({ params }: VariantPageProps) {
  const { slug, variant: variantSlug } = await params;
  const result = getProductVariantBySlugs(slug, variantSlug);
  if (!result) notFound();

  const { group, variant } = result;
  const whatsappMessage = `Hello ${BRAND.name}, I would like to enquire about ${variant.name}${
    variant.sizeSpec ? ` (${variant.sizeSpec})` : ""
  } from the ${group.categoryName} range.`;

  const specs = [
    { label: "Product Line", value: group.name },
    { label: "Category", value: group.categoryName },
    { label: "Style / Type", value: variant.typeTag },
    ...(variant.colorName
      ? [{ label: "Colour / Finish", value: variant.colorName }]
      : []),
    {
      label: "Size / Dimensions",
      value: variant.sizeSpec ?? "Standard & Custom Sizes Available",
    },
    {
      label: "Customization",
      value: "Custom sizing, colours & hospital logo embroidery on bulk orders",
    },
  ];

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3.5 text-xs text-muted sm:px-6 lg:px-8">
          <Link href="/" className="transition-colors hover:text-brand-blue">
            Home
          </Link>
          <ChevronRightIcon className="h-3.5 w-3.5 text-border" />
          <Link
            href="/products"
            className="transition-colors hover:text-brand-blue"
          >
            Products
          </Link>
          <ChevronRightIcon className="h-3.5 w-3.5 text-border" />
          <Link
            href={`/products/${group.id}`}
            className="transition-colors hover:text-brand-blue"
          >
            {group.name}
          </Link>
          <ChevronRightIcon className="h-3.5 w-3.5 text-border" />
          <span className="font-semibold text-foreground">{variant.name}</span>
        </div>
      </div>

      {/* Main Variant Detail */}
      <section className="py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/products/${group.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            Back to {group.name} ({group.variants.length}{" "}
            {group.variants.length === 1 ? "option" : "variants"})
          </Link>

          <div className="mt-6 grid gap-10 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-surface-alt">
                <Image
                  src={variant.image}
                  alt={variant.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                {variant.sizeSpec && (
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#07192B]/85 px-3.5 py-1.5 text-xs font-semibold text-white tabular-nums backdrop-blur-sm">
                    <RulerIcon className="h-3.5 w-3.5 text-[#7BE3B6]" />
                    {variant.sizeSpec}
                  </span>
                )}
              </div>
            </div>

            {/* Info & Variant Switcher */}
            <div className="flex flex-col lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <Link
                  href={`/products?category=${group.categoryId}`}
                  className="font-semibold uppercase tracking-[0.12em] text-brand-green hover:underline"
                >
                  {group.categoryName}
                </Link>
                <span className="text-border">•</span>
                <span className="rounded-full bg-surface px-2.5 py-0.5 font-semibold text-foreground/80">
                  {variant.typeTag}
                </span>
              </div>

              <TextReveal
                key={variant.id}
                as="h1"
                delay={0.08}
                stagger={0.05}
                text={variant.name}
                className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              />

              {variant.colorName && variant.swatch && (
                <FadeIn immediate y={10} delay={0.22}>
                  <div className="mt-4 inline-flex w-fit items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-foreground">
                    <span
                      className="h-4 w-4 rounded-full border border-slate-300 shadow-inner"
                      style={{ backgroundColor: variant.swatch }}
                    />
                    Colour: {variant.colorName}
                  </div>
                </FadeIn>
              )}

              <FadeIn immediate y={12} delay={0.28}>
                <p className="mt-5 text-base leading-relaxed text-muted">
                  {variant.description}
                </p>
              </FadeIn>

              {/* Sibling variant links */}
              {group.variants.length > 1 && (
                <div className="mt-7 border-t border-border pt-6">
                  <div className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                    Switch Variant ({group.variants.length})
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.variants.map((item) => {
                      const active = item.id === variant.id;
                      return (
                        <Link
                          key={item.id}
                          href={`/products/${group.id}/${item.id}`}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                            active
                              ? "border-brand-blue bg-brand-blue text-white shadow-sm"
                              : "border-border bg-white text-foreground hover:border-brand-blue/50 hover:bg-brand-blue-soft/60 hover:text-brand-blue"
                          }`}
                        >
                          {item.swatch && (
                            <span
                              className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                                active ? "border-white/70" : "border-slate-300"
                              }`}
                              style={{ backgroundColor: item.swatch }}
                            />
                          )}
                          <span>{item.colorName ?? item.typeTag}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/enquiries?category=${encodeURIComponent(
                    group.categoryId
                  )}&product=${encodeURIComponent(variant.name)}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-blue-dark sm:flex-initial"
                >
                  Enquire About This Variant
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                    whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark sm:flex-initial"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-muted">
                <CheckCircleIcon className="h-4 w-4 shrink-0 text-brand-green" />
                Bulk pricing &amp; custom sizes available from {BRAND.name}
                , Ahmedabad.
              </div>
            </div>
          </div>

          {/* Specification Table */}
          <div className="mt-8 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
            <TextReveal
              as="h2"
              immediate={false}
              stagger={0.04}
              text="Product Specifications"
              className="font-sans text-xl font-bold text-foreground"
            />
            <dl className="mt-5 divide-y divide-border/70">
              {specs.map((row) => (
                <div
                  key={row.label}
                  className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-muted sm:text-sm sm:normal-case sm:tracking-normal">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-foreground tabular-nums sm:col-span-2">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

export default function VariantDetailPage({ params }: VariantPageProps) {
  return (
    <div className="bg-surface/40">
      <Suspense fallback={<VariantDetailSkeleton />}>
        <VariantDetailContent params={params} />
      </Suspense>
    </div>
  );
}
