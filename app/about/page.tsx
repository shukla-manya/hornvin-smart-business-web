import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "About Hornvin | Hornvin",
  description:
    "Hornvin—Mumbai, est. 2024: lubricant manufacturing, spare parts and accessories, import/export, and licensed trading for automotive and industrial markets.",
};

const capabilityList = [
  "Lubricant manufacturing (automotive and industrial)",
  "Spare parts manufacturing and trading",
  "Accessories manufacturing",
  "Import and export of lubrication products",
  "Licensed, documented production and distribution processes",
] as const;

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 flex-1">
        <article>
          <header className="border-b border-hornvin-border bg-hornvin-white pt-24 sm:pt-28">
            <div className="mx-auto max-w-3xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8">
              <RevealOnScroll>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hornvin-blue">Company</p>
                <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-hornvin-black sm:text-4xl md:text-5xl">
                  About Hornvin
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-hornvin-muted">
                  Headquartered in Mumbai and established in 2024, Hornvin combines manufacturing, trading, and
                  international supply for lubricants, spare parts, and accessories—under fully licensed operations.
                </p>
              </RevealOnScroll>
            </div>
          </header>

          <div className="bg-hornvin-surface">
            <div className="mx-auto max-w-3xl space-y-12 px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] py-12 sm:px-6 sm:py-20 lg:px-8">
              <RevealOnScroll>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-hornvin-black sm:text-2xl">
                    Business operations
                  </h2>
                  <div className="mt-5 space-y-5 text-base leading-relaxed text-hornvin-muted">
                    <p>
                      Hornvin operates as a multi-dimensional organization specializing in the manufacturing, trading,
                      and global distribution of high-performance lubrication solutions. Based in Mumbai and established
                      in 2024, the company is positioned to serve both automotive and industrial customers with clear
                      specifications and accountable supply.
                    </p>
                    <p>
                      We manufacture advanced lubricants for modern engines and heavy-duty machinery. Beyond
                      lubricants, Hornvin manufactures and trades spare parts and accessories—supporting a fuller
                      ecosystem for maintenance and uptime.
                    </p>
                    <p>
                      Our footprint extends through import and export, enabling access to quality products across
                      borders while maintaining consistent documentation and quality expectations.
                    </p>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={60}>
                <div className="rounded-2xl border border-hornvin-border bg-hornvin-white p-6 shadow-sm sm:p-8">
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-hornvin-black sm:text-2xl">
                    Certifications and capabilities
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-hornvin-muted">
                    Hornvin holds the licenses and registrations required for manufacturing, trading, and distribution in
                    our scope of work. Compliance is treated as a baseline—not a marketing claim—covering quality,
                    safety, and operational transparency.
                  </p>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-hornvin-black">
                    Capabilities include
                  </p>
                  <ul className="mt-4 space-y-3 text-base leading-relaxed text-hornvin-muted">
                    {capabilityList.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hornvin-blue" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-base leading-relaxed text-hornvin-muted">
                    This integrated model supports consistent quality, predictable lead times, and a single point of
                    accountability for partners who require more than a catalogue SKU.
                  </p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={100}>
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-hornvin-black sm:text-2xl">
                    Company background
                  </h2>
                  <p className="mt-5 text-base leading-relaxed text-hornvin-muted">
                    Founded in 2024 and headquartered in Mumbai, Hornvin was established to raise the standard for how
                    lubrication and related products are specified, supplied, and supported in competitive markets.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-hornvin-muted">
                    In its early phase, the company has focused on quality-led manufacturing, customer-centric
                    solutions, and scalable processes—from batch controls to partner communication—so growth does not
                    come at the expense of discipline.
                  </p>
                </div>
              </RevealOnScroll>

              <div className="grid gap-6 pt-2 sm:grid-cols-2">
                <RevealOnScroll delay={80}>
                  <div className="relative h-full overflow-hidden rounded-2xl border border-hornvin-border bg-hornvin-white p-6 shadow-sm sm:p-8">
                    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-hornvin-blue to-hornvin-blue-tint" />
                    <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wider text-hornvin-blue">
                      Mission
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-hornvin-muted">
                      To deliver innovative, high-performance lubrication and related solutions that improve
                      efficiency, reliability, and equipment life—without compromising compliance or transparency.
                    </p>
                  </div>
                </RevealOnScroll>
                <RevealOnScroll delay={120}>
                  <div className="relative h-full overflow-hidden rounded-2xl border border-hornvin-border bg-hornvin-white p-6 shadow-sm sm:p-8">
                    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-hornvin-red to-hornvin-red-hover" />
                    <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wider text-hornvin-red">
                      Vision
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-hornvin-muted">
                      To be recognised as a trusted lubrication and industrial supply partner—known for quality,
                      disciplined execution, and long-term relationships with customers and distributors.
                    </p>
                  </div>
                </RevealOnScroll>
              </div>

              <RevealOnScroll delay={100}>
                <div className="flex flex-col items-start gap-4 rounded-2xl border border-hornvin-border bg-hornvin-white px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <p className="text-sm font-medium text-hornvin-muted">
                    Explore products, capabilities, or speak with our team.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/products"
                      className="inline-flex rounded-full bg-hornvin-blue px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-hornvin-blue-hover"
                    >
                      View products
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex rounded-full border border-hornvin-border bg-hornvin-white px-5 py-2.5 text-sm font-semibold text-hornvin-black transition hover:border-hornvin-blue/30 hover:bg-hornvin-surface"
                    >
                      Contact us
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
