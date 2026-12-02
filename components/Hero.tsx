import Image from "next/image";
import Link from "next/link";
import { HORNVIN_LOGO_URL } from "@/lib/hornvin-brand";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] overflow-x-clip overflow-y-hidden pt-20 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Brand image as atmospheric hero background */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src={HORNVIN_LOGO_URL}
          alt=""
          fill
          priority
          className="object-cover object-[50%_45%] opacity-[0.2] scale-125 blur-[2px] sm:scale-[1.35] sm:opacity-[0.2] sm:blur-[1px]"
          sizes="100vw"
          aria-hidden
        />
        <div
          className="absolute inset-0 mesh-gradient opacity-95"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-hornvin-navy/80 via-hornvin-navy/92 to-hornvin-navy"
          aria-hidden
        />
      </div>

      <div
        className="pointer-events-none absolute -left-24 top-20 z-[1] h-64 w-64 rounded-full bg-hornvin-blue/25 blur-3xl animate-float sm:-left-32 sm:top-24 sm:h-96 sm:w-96"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-24 z-[1] h-56 w-56 rounded-full bg-hornvin-red/15 blur-3xl animate-float sm:-right-24 sm:bottom-32 sm:h-80 sm:w-80"
        style={{ animationDelay: "2s" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.06] animate-pulse-soft"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-18deg, transparent, transparent 2px, rgba(255,255,255,0.06) 2px, rgba(255,255,255,0.06) 3px), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 40px 40px, 40px 40px",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-w-0 max-w-6xl flex-col gap-10 px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-4 sm:gap-12 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
        <div className="min-w-0 flex-1 animate-fade-up">
          <p className="mb-3 inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-widest text-slate-300 sm:mb-4 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Advanced lubrication
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,5.5vw+0.6rem,3.75rem)] font-semibold italic leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            <span className="break-words">Power Your Engine with </span>
            <span className="text-gradient-hero not-italic">Hornvin</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:mt-6 sm:text-lg md:text-xl">
            Advanced lubrication technology engineered for performance, durability, and reliability.
            Designed to protect engines and machinery under the most demanding conditions.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400 sm:mt-4 sm:text-base">
            Hornvin delivers high-performance lubricants built for modern engines and industrial systems.
            With a focus on thermal stability, wear protection, and efficiency, our solutions ensure smooth
            operation and long-lasting performance.
          </p>
          <div className="mt-8 flex w-full min-w-0 flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center">
            <Link
              href="/products"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-hornvin-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-hornvin-blue/35 transition hover:bg-hornvin-blue-hover sm:w-auto sm:px-8 sm:py-3.5"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-hornvin-red px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-hornvin-red/30 transition hover:bg-hornvin-red-hover sm:w-auto sm:px-8 sm:py-3.5"
            >
              Contact Now
            </Link>
          </div>
        </div>

        <div className="relative flex min-w-0 w-full flex-1 justify-center animate-fade-in lg:justify-end">
          <div className="relative aspect-square w-full max-w-[min(100%,min(420px,92vw))] rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-1 shadow-2xl shadow-black/40 backdrop-blur-sm">
            <div className="relative flex h-full min-h-[280px] w-full flex-col justify-between overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-slate-900/90 to-hornvin-navy p-6 sm:min-h-0 sm:p-8 md:p-10">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.35]"
                aria-hidden
              >
                <Image
                  src={HORNVIN_LOGO_URL}
                  alt=""
                  fill
                  className="object-contain object-center p-6 opacity-90"
                  sizes="420px"
                />
              </div>
              <div className="relative z-10">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Performance stack</p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-white sm:text-xl md:text-2xl">
                  <span className="block sm:inline">Thermal · Wear ·</span>{" "}
                  <span className="sm:whitespace-nowrap">Efficiency</span>
                </p>
              </div>
              <div className="relative z-10 space-y-4">
                {[
                  { label: "Film strength", value: 92 },
                  { label: "Oxidation control", value: 88 },
                  { label: "Fuel economy", value: 85 },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>{row.label}</span>
                      <span>{row.value}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-hornvin-red via-orange-400 to-hornvin-blue transition-all duration-1000 ease-out"
                        style={{ width: `${row.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="relative z-10 text-xs leading-relaxed text-slate-500">
                Illustrative metrics — formulated for real-world load cycles and extended drain intervals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
