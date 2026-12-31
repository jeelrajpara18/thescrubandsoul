import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RulerIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { FadeIn, TextReveal } from "@/components/MotionPrimitives";
import {
  BRAND,
  getProductGroupBySlug,
  getRelatedProductGroups,
  PRODUCT_GROUPS,
} from "@/lib/data";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCT_GROUPS.map((group) => ({ slug: group.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const group = getProductGroupBySlug(slug);
  if (!group) {
    return { title: "Product Not Found" };
  }
  return {
    title: group.name,
    description: `${group.description} Available in ${group.variants.length} variant${
      group.variants.length === 1 ? "" : "s"
    } from ${BRAND.name}.`,
  };
}

function ProductDetailSkeleton() {
  return (
    <div>
      <div className="border-b border-border bg-white py-10 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full animate-pulse rounded-3xl bg-surface-alt" />
          </div>
          <div className="space-y-4 lg:col-span-6">
            <div className="h-6 w-28 animate-pulse rounded-full bg-brand-green-soft" />
            <div className="h-11 w-3/4 animate-pulse rounded-xl bg-surface-alt" />
            <div className="h-4 w-full animate-pulse rounded bg-surface-alt" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-surface-alt" />
            <div className="flex gap-3 pt-4">
              <div className="h-11 w-44 animate-pulse rounded-full bg-brand-blue-soft" />
              <div className="h-11 w-44 animate-pulse rounded-full bg-surface-alt" />
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-border bg-white"
            >
              <div className="aspect-[4/3] animate-pulse bg-surface-alt" />
              <div className="space-y-2.5 p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-surface-alt" />
                <div className="h-3.5 w-full animate-pulse rounded bg-surface-alt" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

async function ProductDetailContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const group = getProductGroupBySlug(slug);
  if (!group) notFound();

  const related = getRelatedProductGroups(group, 4);
  const whatsappMessage = `Hello ${BRAND.name}, I would like to enquire about ${group.name} (${group.categoryName}).`;

  return (
    <>
      {/* Breadcrumb bar */}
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
            href={`/products?category=${group.categoryId}`}
            className="transition-colors hover:text-brand-blue"
          >
            {group.categoryName}
          </Link>
          <ChevronRightIcon className="h-3.5 w-3.5 text-border" />
          <span className="font-semibold text-foreground">{group.name}</span>
        </div>
      </div>

      {/* Product Overview Hero */}
      <section className="border-b border-border bg-white py-10 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-border bg-surface-alt shadow-lg shadow-brand-blue/5">
              <Image
                src={group.image}
                alt={group.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {group.sizeSpec && (
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#07192B]/85 px-3.5 py-1.5 text-xs font-semibold text-white tabular-nums backdrop-blur-sm">
                  <RulerIcon className="h-3.5 w-3.5 text-[#7BE3B6]" />
                  {group.sizeSpec}
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <FadeIn immediate y={12} delay={0}>
              <Link
                href={`/products?category=${group.categoryId}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-green/25 bg-brand-green-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-green-dark transition-colors hover:bg-brand-green hover:text-white"
              >
                {group.categoryName}
              </Link>
            </FadeIn>

            <TextReveal
              key={group.id}
              as="h1"
              delay={0.08}
              stagger={0.055}
              text={group.name}
              className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            />

            <FadeIn immediate y={14} delay={0.26}>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {group.description}
              </p>
            </FadeIn>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-brand-blue-soft px-3.5 py-1.5 text-brand-blue">
                {group.typeTag}
              </span>
              <span className="rounded-full bg-surface px-3.5 py-1.5 text-foreground tabular-nums">
                {group.variants.length}{" "}
                {group.variants.length === 1 ? "Variant" : "Variants"} Available
              </span>
              {group.sizeSpec && (
                <span className="rounded-full bg-surface px-3.5 py-1.5 text-foreground tabular-nums">
                  Size: {group.sizeSpec}
                </span>
              )}
            </div>

            {/* Swatch quick preview links directly to variant slugs */}
            {group.variants.length > 1 && (
              <div className="mt-7 border-t border-border pt-6">
                <div className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                  Quick jump to a variant
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.variants.map((variant) => (
                    <Link
                      key={variant.id}
                      href={`/products/${group.id}/${variant.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-brand-blue hover:bg-brand-blue-soft/60 hover:text-brand-blue"
                    >
                      {variant.swatch && (
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-slate-300"
                          style={{ backgroundColor: variant.swatch }}
                        />
                      )}
                      {variant.colorName ?? variant.typeTag}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={`/enquiries?category=${encodeURIComponent(
                  group.categoryId
                )}&product=${encodeURIComponent(group.name)}`}
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-blue-dark"
              >
                Request Bulk Quote
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                  whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Variants Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-green">
                Available Options
              </span>
              <TextReveal
                as="h2"
                immediate={false}
                stagger={0.04}
                text={`${group.name} Variants (${group.variants.length})`}
                className="mt-1.5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              />
              <p className="mt-1.5 text-sm text-muted">
                Click any variant below to view its dedicated specification page
                and send a pre-filled enquiry.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:underline"
            >
              <ChevronLeftIcon className="h-4 w-4" />
              All Products
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {group.variants.map((variant) => (
              <Link
                key={variant.id}
                href={`/products/${group.id}/${variant.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt">
                  <Image
                    src={variant.image}
                    alt={variant.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-foreground shadow-sm backdrop-blur-sm">
                    {variant.typeTag}
                  </span>
                  {variant.sizeSpec && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#07192B]/85 px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums backdrop-blur-sm">
                      <RulerIcon className="h-3 w-3 text-[#7BE3B6]" />
                      {variant.sizeSpec}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-sans text-base font-bold leading-snug text-foreground transition-colors group-hover:text-brand-blue">
                    {variant.name}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">
                    {variant.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                    {variant.colorName && variant.swatch ? (
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-foreground/80">
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-slate-300 shadow-inner"
                          style={{ backgroundColor: variant.swatch }}
                        />
                        <span className="truncate">{variant.colorName}</span>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-muted">
                        Standard
                      </span>
                    )}

                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-blue group-hover:underline">
                      View
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="border-t border-border bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TextReveal
            as="h2"
            immediate={false}
            stagger={0.04}
            text="More from our hospital linen range"
            className="font-sans text-2xl font-bold text-foreground"
          />
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-border bg-surface/50 transition-all hover:border-brand-blue/40 hover:bg-white hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-green">
                    {item.categoryName}
                  </div>
                  <div className="mt-1 font-sans text-sm font-bold text-foreground group-hover:text-brand-blue">
                    {item.name}
                  </div>
                  <div className="mt-1 text-xs text-muted tabular-nums">
                    {item.variants.length}{" "}
                    {item.variants.length === 1 ? "option" : "variants"}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <div className="bg-surface/40">
      <Suspense fallback={<ProductDetailSkeleton />}>
        <ProductDetailContent params={params} />
      </Suspense>
    </div>
  );
}
