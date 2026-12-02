import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Products | Hornvin",
  description:
    "Premium Hornvin lubricants: engine oils, gear oils, hydraulic oils, compressor oils, and motorcycle oils for performance-driven environments.",
};

const products = [
  {
    title: "Engine Oils",
    description: "Optimized for fuel efficiency, reduced wear, and extended engine life.",
  },
  {
    title: "Gear Oils",
    description: "Designed for high load-carrying capacity and smooth transmission performance.",
  },
  {
    title: "Hydraulic Oils",
    description: "Ensures system stability and consistent pressure in industrial operations.",
  },
  {
    title: "Compressor Oils",
    description: "Delivers thermal stability and prevents oxidation under continuous use.",
  },
  {
    title: "Motorcycle Oils",
    description: "Enhances engine performance and protects against high RPM stress.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 flex-1">
        <article>
          <header className="border-b border-hornvin-border bg-hornvin-white pt-24 sm:pt-28">
            <div className="mx-auto max-w-3xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8">
              <RevealOnScroll>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hornvin-blue">Catalog</p>
                <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-hornvin-black sm:text-4xl md:text-5xl">
                  Premium Lubricants for Every Need
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-hornvin-muted">
                  Hornvin offers a wide range of products designed for performance-driven environments.
                </p>
              </RevealOnScroll>
            </div>
          </header>

          <div className="bg-hornvin-surface">
            <div className="mx-auto max-w-3xl space-y-6 px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] py-12 sm:px-6 sm:py-20 lg:px-8">
              {products.map((p, i) => (
                <RevealOnScroll key={p.title} delay={i * 70}>
                  <div className="rounded-2xl border border-hornvin-border bg-hornvin-white p-5 shadow-sm transition hover:border-hornvin-blue/25 hover:shadow-md sm:p-7 md:p-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-hornvin-blue/10 text-lg text-hornvin-blue sm:mt-1"
                        aria-hidden
                      >
                        ◆
                      </span>
                      <div>
                        <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-hornvin-black">
                          {p.title}
                        </h2>
                        <p className="mt-2 text-base leading-relaxed text-hornvin-muted">{p.description}</p>
                      </div>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}

              <RevealOnScroll delay={120}>
                <div className="flex flex-col gap-4 rounded-2xl border border-hornvin-border bg-hornvin-white px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <p className="text-sm font-medium text-hornvin-muted">Need a recommendation for your application?</p>
                  <Link
                    href="/contact"
                    className="inline-flex justify-center rounded-full bg-hornvin-red px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-hornvin-red-hover"
                  >
                    Contact us
                  </Link>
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
