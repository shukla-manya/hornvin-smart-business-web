import { RevealOnScroll } from "./RevealOnScroll";

const points = [
  {
    title: "Advanced Protection",
    body: "Superior film strength reduces friction and prevents wear.",
    dot: "bg-hornvin-blue",
  },
  {
    title: "High Performance",
    body: "Ensures smooth operation even in extreme conditions.",
    dot: "bg-hornvin-red",
  },
  {
    title: "Thermal Stability",
    body: "Performs reliably under high temperatures and stress.",
    dot: "bg-hornvin-blue",
  },
  {
    title: "Fuel Efficiency",
    body: "Optimized formulations improve engine efficiency.",
    dot: "bg-hornvin-red",
  },
  {
    title: "Long Service Life",
    body: "Reduces maintenance frequency and downtime.",
    dot: "bg-hornvin-blue",
  },
  {
    title: "Trusted Quality",
    body: "Consistent performance across all applications.",
    dot: "bg-hornvin-red",
  },
];

export function WhyHornvin() {
  return (
    <section className="relative bg-hornvin-navy py-16 text-white sm:py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(30,58,138,0.35), transparent 45%), radial-gradient(circle at 80% 70%, rgba(225,29,46,0.14), transparent 40%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] sm:px-6 lg:px-8">
        <RevealOnScroll>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,4vw+0.5rem,2.25rem)] font-semibold tracking-tight sm:text-4xl">
            Why Hornvin
          </h2>
        </RevealOnScroll>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {points.map((p, i) => (
            <RevealOnScroll key={p.title} delay={i * 70}>
              <div className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.07] sm:p-6">
                <div className="flex items-start gap-3">
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${p.dot}`} />
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{p.body}</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
