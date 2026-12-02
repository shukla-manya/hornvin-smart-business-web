import Link from "next/link";
import { RevealOnScroll } from "./RevealOnScroll";

const categories = [
  {
    title: "Automotive Lubricants",
    items: ["Engine Oils (Petrol & Diesel)", "Motorcycle Oils", "Transmission Fluids"],
    accent: "from-hornvin-blue to-hornvin-blue-hover",
  },
  {
    title: "Industrial Lubricants",
    items: ["Hydraulic Oils", "Gear Oils", "Compressor Oils"],
    accent: "from-hornvin-blue-hover to-hornvin-blue",
  },
  {
    title: "Specialty Products",
    items: ["High-temperature lubricants", "Heavy-load solutions", "Long-drain interval oils"],
    accent: "from-hornvin-red to-hornvin-red-hover",
  },
];

export function ProductRange() {
  return (
    <section id="products" className="relative scroll-mt-20 bg-hornvin-white py-16 sm:scroll-mt-24 sm:py-20 md:py-28">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hornvin-border to-transparent" />
      <div className="mx-auto max-w-6xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex min-w-0 max-w-2xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,4vw+0.5rem,2.25rem)] font-semibold tracking-tight text-hornvin-black sm:text-4xl">
                Our Product Range
              </h2>
              <p className="mt-3 text-base leading-relaxed text-hornvin-muted sm:mt-4 sm:text-lg">
                From passenger vehicles to heavy industrial machinery, Hornvin offers a comprehensive range of
                lubricants designed to optimize performance and extend equipment life.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-hornvin-blue transition hover:text-hornvin-blue-hover"
            >
              Full product list
              <span aria-hidden>→</span>
            </Link>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <RevealOnScroll key={cat.title} delay={i * 90}>
              <article className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-hornvin-border bg-hornvin-surface p-5 shadow-sm transition hover:-translate-y-1 hover:border-hornvin-blue/25 hover:shadow-lg sm:p-6">
                <div
                  className={`mb-5 h-1 w-12 rounded-full bg-gradient-to-r ${cat.accent} transition group-hover:w-20`}
                />
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-hornvin-black">
                  {cat.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-hornvin-muted">
                  {cat.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-hornvin-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
