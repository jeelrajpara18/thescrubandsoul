"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { BRAND, PRODUCT_CATEGORIES } from "@/lib/data";
import {
  CheckCircleIcon,
  MailIcon,
  WhatsAppIcon,
} from "./Icons";
import { TextReveal } from "./MotionPrimitives";

const CUSTOMIZATION_OPTIONS = [
  "Hospital logo embroidery / printing",
  "Custom drape or bedsheet dimensions",
  "Specific department colour-coding",
  "Waterproof / fluid-repellent finish",
  "Disposable bulk packaging",
];

interface FormValues {
  fullName: string;
  organization: string;
  phone: string;
  email: string;
  city: string;
  category: string;
  productName: string;
  quantity: string;
  customizations: string[];
  notes: string;
}

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category") ?? "";
  const initialProduct = searchParams.get("product") ?? "";

  const matchedCategory =
    PRODUCT_CATEGORIES.find((c) => c.id === initialCat)?.name ??
    (initialCat ? initialCat : "Multiple / Custom Requirement");

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    organization: "",
    phone: "",
    email: "",
    city: "",
    category: matchedCategory,
    productName: initialProduct,
    quantity: "",
    customizations: [],
    notes: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleCustomization = (option: string) => {
    setValues((prev) => ({
      ...prev,
      customizations: prev.customizations.includes(option)
        ? prev.customizations.filter((item) => item !== option)
        : [...prev.customizations, option],
    }));
  };

  const buildSummaryText = () => {
    const lines = [
      `Hello ${BRAND.name}, I would like to request a quote for hospital linen.`,
      "",
      `Name: ${values.fullName}`,
      `Hospital / Organization: ${values.organization}`,
      `Phone: ${values.phone}`,
      values.email ? `Email: ${values.email}` : null,
      values.city ? `City: ${values.city}` : null,
      `Category: ${values.category}`,
      values.productName ? `Product(s): ${values.productName}` : null,
      values.quantity ? `Estimated Quantity: ${values.quantity}` : null,
      values.customizations.length > 0
        ? `Customization: ${values.customizations.join(", ")}`
        : null,
      values.notes ? `Additional Notes: ${values.notes}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!values.fullName.trim() || !values.organization.trim() || !values.phone.trim()) {
      setError("Please fill in your name, hospital/organization name, and phone number.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    const summary = buildSummaryText();
    const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      summary
    )}`;
    const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Hospital Linen Enquiry – ${values.organization}`
    )}&body=${encodeURIComponent(summary)}`;

    return (
      <div className="rounded-3xl border border-brand-green/30 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green-soft text-brand-green">
          <CheckCircleIcon className="h-7 w-7" />
        </div>
        <TextReveal
          as="h2"
          immediate
          stagger={0.045}
          text="Your enquiry summary is ready!"
          className="mt-5 font-sans text-2xl font-extrabold text-foreground"
        />
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
          Because this website draft does not yet have a live email server
          connected, please send your prepared enquiry directly via WhatsApp or
          your email app so our team receives it immediately.
        </p>

        <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
            {summary}
          </pre>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send via WhatsApp
          </a>
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue-dark"
          >
            <MailIcon className="h-4 w-4" />
            Send via Email
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
          >
            Edit Details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:p-10"
      noValidate
    >
      <TextReveal
        as="h2"
        immediate={false}
        stagger={0.04}
        text="Bulk & Custom Linen Enquiry Form"
        className="font-sans text-2xl font-bold text-foreground"
      />
      <p className="mt-1.5 text-sm text-muted">
        Tell us what your hospital or clinic needs — fields marked with{" "}
        <span className="text-red-600">*</span> are required.
      </p>

      {error && (
        <div
          className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            placeholder="e.g. Dr. Rajesh Patel"
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="organization"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            Hospital / Clinic Name <span className="text-red-600">*</span>
          </label>
          <input
            id="organization"
            type="text"
            required
            value={values.organization}
            onChange={(e) =>
              setValues({ ...values, organization: e.target.value })
            }
            placeholder="e.g. Care Multispeciality Hospital"
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            Phone / WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="+91 98XXXXXXXX"
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15 tabular-nums"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="procurement@hospital.com"
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="city"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            City / State
          </label>
          <input
            id="city"
            type="text"
            value={values.city}
            onChange={(e) => setValues({ ...values, city: e.target.value })}
            placeholder="e.g. Ahmedabad, Gujarat"
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="category"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            Product Category
          </label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => setValues({ ...values, category: e.target.value })}
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          >
            <option value="Multiple / Custom Requirement">
              Multiple / Custom Requirement
            </option>
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="productName"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            Specific Product / Dimensions
          </label>
          <input
            id="productName"
            type="text"
            value={values.productName}
            onChange={(e) =>
              setValues({ ...values, productName: e.target.value })
            }
            placeholder="e.g. Abdominal Sheet 50 × 90 in, Navy Scrubs"
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>

        <div>
          <label
            htmlFor="quantity"
            className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
          >
            Estimated Quantity
          </label>
          <input
            id="quantity"
            type="text"
            value={values.quantity}
            onChange={(e) => setValues({ ...values, quantity: e.target.value })}
            placeholder="e.g. 100 sets / 500 pieces"
            className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>
      </div>

      {/* Customization checkboxes */}
      <div className="mt-7">
        <span className="block text-xs font-semibold uppercase tracking-wide text-foreground/80">
          Customization Options (Optional)
        </span>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {CUSTOMIZATION_OPTIONS.map((option) => {
            const checked = values.customizations.includes(option);
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition-colors ${
                  checked
                    ? "border-brand-blue bg-brand-blue-soft/60 text-brand-blue font-medium"
                    : "border-border bg-surface/40 text-foreground/80 hover:border-brand-blue/30"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCustomization(option)}
                  className="h-4 w-4 rounded border-border text-brand-blue focus:ring-brand-blue"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="notes"
          className="block text-xs font-semibold uppercase tracking-wide text-foreground/80"
        >
          Additional Notes / Delivery Timeline
        </label>
        <textarea
          id="notes"
          rows={4}
          value={values.notes}
          onChange={(e) => setValues({ ...values, notes: e.target.value })}
          placeholder="Share preferred colours, GSM/fabric notes, reusable vs. disposable preference, or target delivery date..."
          className="mt-2 w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/15"
        />
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Next step generates a ready-to-send message for WhatsApp or email.
        </p>
        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center rounded-full bg-brand-blue px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-blue-dark"
        >
          Prepare Enquiry
        </button>
      </div>
    </form>
  );
}
