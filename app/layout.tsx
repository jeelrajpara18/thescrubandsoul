import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { ScrollToTop } from "@/components/ScrollToTop";
import { BRAND } from "@/lib/data";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${BRAND.name} | Hospital Linen & Medical Apparel`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "The Scrub Soul supplies hospital-grade OT linen, scrub suits, doctor coats, patient gowns, surgical drape sheets, bedsheets, cubicle curtains, aprons, nurse uniforms, blankets, and towels across healthcare facilities from Ahmedabad.",
  keywords: [
    "The Scrub Soul",
    "hospital linen Ahmedabad",
    "OT linen",
    "scrub suits",
    "doctor coat",
    "patient gown",
    "hospital drape sheet",
    "cubicle curtain",
    "nurse uniform",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        <MotionProvider>
          <ScrollToTop />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
