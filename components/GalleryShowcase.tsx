"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/data";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  XIcon,
} from "./Icons";
import { EASE_OUT, TextReveal } from "./MotionPrimitives";

const FILTERS = [
  "All",
  "OT & Surgical",
  "Uniforms & Apparel",
  "Ward & Bedding",
  "Quality & Craft",
] as const;

type FilterOption = (typeof FILTERS)[number];

export function GalleryShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems: GalleryItem[] =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const selectedItem =
    selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, visibleItems.length]);

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    setSelectedIndex(null);
  };

  return (
    <div>
      {/* Filter tabs with shared animated pill */}
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          const count =
            filter === "All"
              ? GALLERY_ITEMS.length
              : GALLERY_ITEMS.filter((i) => i.category === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilterChange(filter)}
              className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors tabular-nums ${
                active
                  ? "text-white"
                  : "border border-border bg-white text-foreground/80 hover:border-brand-blue/40 hover:text-brand-blue"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-0 rounded-full bg-brand-blue shadow-sm"
                />
              )}
              <span className="relative z-10">
                {filter} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Gallery grid */}
      <motion.div
        layout
        className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm transition-shadow duration-300 hover:border-brand-blue/40 hover:shadow-lg ${
                idx === 0 && activeFilter === "All"
                  ? "sm:col-span-2 lg:col-span-2"
                  : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-surface-alt ${
                  idx === 0 && activeFilter === "All"
                    ? "aspect-[16/9] sm:aspect-[2/1]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={
                    idx === 0 && activeFilter === "All"
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07192B]/80 via-[#07192B]/10 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-flex rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
                    {item.category}
                  </span>
                  <h2 className="mt-2 font-sans text-lg font-bold leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-200">{item.subtitle}</p>
                </div>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061321]/90 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              key="lightbox-content"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-foreground shadow-md transition-colors hover:bg-white"
                aria-label="Close lightbox"
              >
                <XIcon className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-[#0B1E30]">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + visibleItems.length) %
                            visibleItems.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow-md transition-colors hover:bg-white"
                      aria-label="Previous image"
                    >
                      <ChevronLeftIcon className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex + 1) % visibleItems.length
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow-md transition-colors hover:bg-white"
                      aria-label="Next image"
                    >
                      <ChevronRightIcon className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="font-semibold uppercase tracking-[0.12em] text-brand-green">
                      {selectedItem.category}
                    </span>
                    <span className="text-muted tabular-nums">
                      {selectedIndex + 1} / {visibleItems.length}
                    </span>
                  </div>
                  <TextReveal
                    key={selectedItem.id}
                    as="h3"
                    immediate
                    stagger={0.04}
                    text={selectedItem.title}
                    className="mt-1 font-sans text-xl font-bold text-foreground"
                  />
                  <p className="mt-1 text-sm text-muted">
                    {selectedItem.subtitle}
                  </p>
                </div>
                <Link
                  href={selectedItem.productLink}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
                >
                  Explore Range
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
