import Link from "next/link";
import { RevealOnScroll } from "./RevealOnScroll";

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 bg-hornvin-surface py-16 sm:scroll-mt-24 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hornvin-blue">About Hornvin</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(1.5rem,4vw+0.5rem,2.25rem)] font-semibold tracking-tight text-hornvin-black sm:text-4xl">
                Mumbai roots. Industrial-grade execution.
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex w-fit shrink-0 items-center gap-2 text-sm font-semibold text-hornvin-blue transition hover:text-hornvin-blue-hover"
            >
              Company profile
              <span aria-hidden>→</span>
            </Link>
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll delay={80}>
            <div className="relative overflow-hidden rounded-2xl border border-hornvin-border bg-hornvin-white p-6 shadow-sm sm:p-8">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-hornvin-blue/12 blur-2xl"
                aria-hidden
              />
              <p className="relative text-base leading-relaxed text-hornvin-muted">
                Established in <strong className="font-semibold text-hornvin-black">2024</strong> and based in{" "}
                <strong className="font-semibold text-hornvin-black">Mumbai</strong>, Hornvin manufactures lubricants
                for automotive and industrial applications. We complement our own production with import and export
                of lubrication products, and with the manufacture and trade of spare parts and accessories—so partners
                can source related lines through one accountable structure.
              </p>
              <p className="relative mt-5 text-base leading-relaxed text-hornvin-muted">
                All manufacturing and trading activity is conducted under the licenses and registrations required for
                compliant operations—supporting traceability, safety, and confidence in every shipment.
              </p>
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={140}>
            <div className="space-y-6 text-base leading-relaxed text-hornvin-muted">
              <p>
                Our lubricant programmes are formulated for modern duty cycles: thermal stability, wear control, and
                predictable drain intervals under load. That same rigour extends to how we qualify suppliers, document
                batches, and support technical questions from workshops and plant teams.
              </p>
              <p>
                Whether the requirement is a fleet-grade engine oil, an industrial hydraulic line, or a coordinated
                package of parts and accessories, Hornvin is structured to respond with clear specifications and
                dependable supply.
              </p>
              <ul className="space-y-3 border-t border-hornvin-border pt-6 text-sm text-hornvin-black">
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hornvin-blue" aria-hidden />
                  <span>Automotive and industrial lubricant manufacturing</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hornvin-blue" aria-hidden />
                  <span>Spare parts and accessories—manufacture and trade</span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-hornvin-blue" aria-hidden />
                  <span>Import, export, and licensed domestic distribution</span>
                </li>
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
