import { RevealOnScroll } from "./RevealOnScroll";

const members = [
  {
    name: "Sameer",
    role: "VP, Software",
    bio: "Defines Hornvin’s technology direction and software strategy, aligning product engineering with scalable, secure operations.",
  },
  {
    name: "Priyanka",
    role: "Business Development Executive",
    bio: "Leads partnerships and market development with a disciplined focus on relationships, pipeline quality, and long-term account growth.",
  },
  {
    name: "Manya Shukla",
    role: "Software Engineer",
    bio: "Builds and maintains modern web and platform experiences that keep customer-facing and internal tools fast, clear, and dependable.",
  },
  {
    name: "Kavita",
    role: "Flutter Developer",
    bio: "Delivers cross-platform mobile applications with attention to performance, accessibility, and a polished interface layer.",
  },
] as const;

export function TeamSection() {
  return (
    <section
      id="team"
      className="scroll-mt-20 border-t border-hornvin-border bg-hornvin-white py-16 sm:scroll-mt-24 sm:py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] sm:px-6 lg:px-8">
        <RevealOnScroll>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hornvin-blue">People</p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.5rem,4vw+0.5rem,2.25rem)] font-semibold tracking-tight text-hornvin-black sm:text-4xl">
            Meet our team
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-hornvin-muted sm:text-lg">
            A compact group combining software delivery, business development, and mobile product craft—supporting
            Hornvin’s operations and digital presence.
          </p>
        </RevealOnScroll>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((person, i) => (
            <RevealOnScroll key={person.name} delay={i * 80}>
              <li className="flex h-full min-w-0 flex-col rounded-2xl border border-hornvin-border bg-hornvin-surface p-6 shadow-sm">
                <p className="font-[family-name:var(--font-display)] text-lg font-semibold text-hornvin-black">
                  {person.name}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-hornvin-blue">{person.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-hornvin-muted">{person.bio}</p>
              </li>
            </RevealOnScroll>
          ))}
        </ul>
      </div>
    </section>
  );
}
