import { RevealOnScroll } from "./RevealOnScroll";

const pillars = [
  {
    title: "Manufacturing",
    summary:
      "In-house production of automotive and industrial lubricants, precision spare parts, and complementary accessories—built to consistent specifications.",
    accent: "from-hornvin-blue to-hornvin-blue-hover",
  },
  {
    title: "Trading",
    summary:
      "Structured domestic trading that pairs our manufactured lines with sourced components, keeping supply predictable for partners and fleets.",
    accent: "from-hornvin-blue-hover to-hornvin-blue",
  },
  {
    title: "Import & export",
    summary:
      "Cross-border movement of lubrication products aligned with documentation, quality checks, and partner expectations across markets.",
    accent: "from-hornvin-red to-hornvin-red-hover",
  },
  {
    title: "Licensed operations",
      summary:
        "Manufacturing, trading, and distribution carried out under the licenses and registrations required for compliant industrial and automotive trade.",
    accent: "from-hornvin-red-hover to-hornvin-red",
  },
] as const;

export function BusinessCapabilities() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-20 border-y border-hornvin-border bg-hornvin-white py-16 sm:scroll-mt-24 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] sm:px-6 lg:px-8">
        <RevealOnScroll>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hornvin-blue">Capabilities</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.5rem,4vw+0.5rem,2.25rem)] font-semibold tracking-tight text-hornvin-black sm:text-4xl">
            How Hornvin operates
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-hornvin-muted sm:text-lg">
            A single organization spanning production, trade, and international supply—governed by license-backed
            processes and clear accountability.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {pillars.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 70}>
              <article className="flex h-full min-w-0 flex-col rounded-2xl border border-hornvin-border bg-hornvin-surface p-6 shadow-sm transition hover:border-hornvin-blue/20 hover:shadow-md">
                <div
                  className={`mb-5 h-1 w-11 rounded-full bg-gradient-to-r ${item.accent} transition group-hover:w-14`}
                />
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-hornvin-black">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-hornvin-muted">{item.summary}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
