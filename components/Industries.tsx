import { RevealOnScroll } from "./RevealOnScroll";

const industries = [
  "Passenger Vehicles",
  "Commercial Fleets",
  "Motorcycles & Scooters",
  "Agricultural Equipment",
  "Industrial Machinery",
  "Workshops & Service Centers",
];

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 bg-hornvin-surface py-16 sm:scroll-mt-24 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] sm:px-6 lg:px-8">
        <RevealOnScroll>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,4vw+0.5rem,2.25rem)] font-semibold tracking-tight text-hornvin-black sm:text-4xl">
            Applications Across Industries
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-hornvin-muted sm:mt-4 sm:text-lg">
            Hornvin lubricants are engineered to perform across diverse environments:
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-hornvin-border bg-hornvin-white shadow-sm">
            <div className="animate-shimmer bg-[length:200%_100%] bg-gradient-to-r from-transparent via-hornvin-blue/12 to-transparent p-[1px]">
              <div className="rounded-2xl bg-hornvin-white px-3 py-6 sm:px-10 sm:py-12">
                <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3">
                  {industries.map((name, i) => (
                    <li
                      key={name}
                      className="flex min-w-0 items-center gap-2.5 rounded-xl border border-hornvin-border bg-hornvin-surface px-3 py-2.5 text-sm font-medium text-hornvin-black transition hover:border-hornvin-blue/30 hover:bg-hornvin-blue-tint sm:gap-3 sm:px-4 sm:py-3"
                      style={{ animationDelay: `${i * 60}ms` }}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-hornvin-blue/10 text-hornvin-blue">
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </span>
                      {name}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-center text-sm text-hornvin-muted">
                  We deliver consistent protection and performance regardless of operating conditions.
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
