"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { PRODUCT_CATEGORIES, PRODUCT_GROUPS } from "@/lib/data";
import { ArrowRightIcon, RulerIcon, SearchIcon, XIcon } from "./Icons";
import { EASE_OUT, TextReveal } from "./MotionPrimitives";

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") ?? "all";

  const validCategoryIds = useMemo(
    () => new Set(PRODUCT_CATEGORIES.map((c) => c.id)),
    []
  );

  const activeCategory =
    initialCategory !== "all" && validCategoryIds.has(initialCategory)
      ? initialCategory
      : "all";

  const [query, setQuery] = useState("");

  const selectCategory = (catId: string) => {
    if (catId === "all") {
      router.replace("/products", { scroll: false });
    } else {
      router.replace(`/products?category=${catId}`, { scroll: false });
    }
  };

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCT_GROUPS.filter((group) => {
      const matchesCat =
        activeCategory === "all" || group.categoryId === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const groupMatches =
        group.name.toLowerCase().includes(q) ||
        group.categoryName.toLowerCase().includes(q) ||
        group.typeTag.toLowerCase().includes(q) ||
        (group.sizeSpec?.toLowerCase().includes(q) ?? false) ||
        group.description.toLowerCase().includes(q);
      if (groupMatches) return true;
      return group.variants.some(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          (v.colorName?.toLowerCase().includes(q) ?? false) ||
          (v.sizeSpec?.toLowerCase().includes(q) ?? false) ||
          v.typeTag.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  const activeCategoryObj = PRODUCT_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full lg:max-w-sm">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, colours, sizes (e.g. 50 × 90)..."
              className="w-full rounded-xl border border-border bg-surface/60 py-2.5 pl-10 pr-9 text-sm text-foreground placeholder:text-muted/80 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
              aria-label="Search products"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                aria-label="Clear search"
              >
                <XIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="text-sm text-muted tabular-nums">
            Showing{" "}
            <strong className="font-semibold text-foreground">
              {filteredGroups.length}
            </strong>{" "}
            of {PRODUCT_GROUPS.length} products
            {activeCategoryObj ? (
              <>
                {" "}
                in{" "}
                <strong className="font-semibold text-brand-blue">
                  {activeCategoryObj.name}
                </strong>
              </>
            ) : null}
          </div>
        </div>

        {/* Category pills with animated shared highlight */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-border/70 pt-4">
          <button
            type="button"
            onClick={() => selectCategory("all")}
            className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
              activeCategory === "all"
                ? "text-white"
                : "border border-border bg-surface/70 text-foreground/80 hover:border-brand-blue/40 hover:text-brand-blue"
            }`}
          >
            {activeCategory === "all" && (
              <motion.span
                layoutId="product-category-pill"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="absolute inset-0 -z-0 rounded-full bg-brand-blue shadow-sm"
              />
            )}
            <span className="relative z-10">
              All Categories ({PRODUCT_GROUPS.length})
            </span>
          </button>
          {PRODUCT_CATEGORIES.map((cat) => {
            const count = PRODUCT_GROUPS.filter(
              (g) => g.categoryId === cat.id
            ).length;
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => selectCategory(cat.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors tabular-nums ${
                  selected
                    ? "text-white"
                    : "border border-border bg-surface/70 text-foreground/80 hover:border-brand-blue/40 hover:text-brand-blue"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="product-category-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-0 rounded-full bg-brand-blue shadow-sm"
                  />
                )}
                <span className="relative z-10">
                  {cat.shortName} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Category banner when filtered */}
      <AnimatePresence mode="wait">
        {activeCategoryObj && (
          <motion.div
            key={activeCategoryObj.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-blue/20 bg-brand-blue-soft/60 p-5 sm:flex-row sm:items-center sm:p-6"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-blue">
                {activeCategoryObj.highlight}
              </div>
              <TextReveal
                key={activeCategoryObj.id}
                as="h2"
                immediate
                stagger={0.04}
                text={activeCategoryObj.name}
                className="mt-1 font-sans text-xl font-bold text-foreground"
              />
              <p className="mt-1 max-w-2xl text-sm text-muted">
                {activeCategoryObj.description}
              </p>
            </div>
            <Link
              href={`/enquiries?category=${activeCategoryObj.id}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-brand-blue-dark"
            >
              Bulk Quote for {activeCategoryObj.shortName}
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* One card per product linking to /products/[slug] */}
      {filteredGroups.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
          className="mt-10 rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-16 text-center"
        >
          <p className="font-sans text-lg font-bold text-foreground">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-muted">
            Try clearing your search or switching to another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              selectCategory("all");
            }}
            className="mt-5 inline-flex items-center rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            Reset Filters
          </button>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group) => {
              const hasMultiple = group.variants.length > 1;
              const swatches = group.variants
                .filter((v) => Boolean(v.swatch))
                .slice(0, 6);
              const extraSwatches =
                group.variants.filter((v) => Boolean(v.swatch)).length -
                swatches.length;

              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.26, ease: EASE_OUT }}
                  className="flex"
                >
                  <Link
                    href={`/products/${group.id}`}
                    className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-lg hover:shadow-brand-blue/5 focus:outline-none focus:ring-2 focus:ring-brand-blue/30"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-alt">
                      <Image
                        src={group.image}
                        alt={group.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-brand-blue shadow-sm backdrop-blur-sm tabular-nums">
                        {hasMultiple
                          ? `${group.variants.length} Variants`
                          : "1 Option"}
                      </span>
                      {group.sizeSpec && (
                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#07192B]/85 px-2.5 py-1 text-[11px] font-semibold text-white tabular-nums backdrop-blur-sm">
                          <RulerIcon className="h-3 w-3 text-[#7BE3B6]" />
                          {group.sizeSpec}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-green">
                        {group.categoryName}
                      </div>
                      <h3 className="mt-1 font-sans text-base font-bold leading-snug text-foreground transition-colors group-hover:text-brand-blue">
                        {group.name}
                      </h3>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">
                        {group.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
                        {swatches.length > 0 ? (
                          <div className="flex items-center">
                            <div className="flex -space-x-1">
                              {swatches.map((v) => (
                                <span
                                  key={v.id}
                                  className="h-4 w-4 rounded-full border-2 border-white shadow-sm ring-1 ring-slate-200"
                                  style={{ backgroundColor: v.swatch }}
                                  title={v.colorName ?? v.name}
                                />
                              ))}
                            </div>
                            {extraSwatches > 0 && (
                              <span className="ml-2 text-[11px] font-semibold text-muted tabular-nums">
                                +{extraSwatches}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-xs font-medium text-muted">
                            {group.typeTag}
                          </span>
                        )}

                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand-blue-soft px-3.5 py-1.5 text-xs font-semibold text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-white">
                          {hasMultiple ? "View Variants" : "View Details"}
                          <ArrowRightIcon className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
