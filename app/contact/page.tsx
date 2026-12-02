import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Contact | Hornvin",
  description:
    "Contact Hornvin for bulk supply, dealer partnerships, product consultation, and technical support. Phone, email, and New Delhi address.",
};

const enquiries = [
  "Bulk lubricant supply",
  "Dealer partnerships",
  "Product consultation",
  "Technical support",
  "Custom packaging",
];

const phoneDisplay = "+91 99536 14892";
const phoneTel = "+919953614892";
const email = "support.hornvin@gmail.com";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 flex-1">
        <article>
          <header className="border-b border-hornvin-border bg-hornvin-white pt-24 sm:pt-28">
            <div className="mx-auto max-w-3xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8">
              <RevealOnScroll>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-hornvin-blue">Contact</p>
                <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-hornvin-black sm:text-4xl md:text-5xl">
                  Get in Touch
                </h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-hornvin-muted">
                  We are here to help you choose the right lubrication solution for your needs.
                </p>
              </RevealOnScroll>
            </div>
          </header>

          <div className="bg-hornvin-surface">
            <div className="mx-auto max-w-3xl space-y-10 px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] py-12 sm:px-6 sm:py-20 lg:px-8">
              <RevealOnScroll>
                <div className="rounded-2xl border border-hornvin-border bg-hornvin-white p-6 shadow-sm sm:p-8 md:p-10">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-hornvin-muted">Contact details</h2>
                  <ul className="mt-6 space-y-5 text-hornvin-muted">
                    <li className="flex gap-3">
                      <span className="text-lg" aria-hidden>
                        📞
                      </span>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-hornvin-muted">Phone</p>
                        <a href={`tel:${phoneTel}`} className="mt-1 block text-lg font-semibold text-hornvin-black hover:text-hornvin-blue-hover">
                          {phoneDisplay}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-lg" aria-hidden>
                        📧
                      </span>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-hornvin-muted">Email</p>
                        <a
                          href={`mailto:${email}`}
                          className="mt-1 block break-all text-lg font-semibold text-hornvin-black hover:text-hornvin-blue-hover"
                        >
                          {email}
                        </a>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-lg" aria-hidden>
                        📍
                      </span>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-hornvin-muted">Address</p>
                        <p className="mt-1 text-base leading-relaxed text-hornvin-muted">
                          Amar Colony, Lajpat Nagar IV
                          <br />
                          New Delhi – 110024, India
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={80}>
                <div className="rounded-2xl border border-hornvin-border bg-hornvin-white p-6 shadow-sm sm:p-8 md:p-10">
                  <h2 className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wider text-hornvin-black">
                    Business enquiries
                  </h2>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {enquiries.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-hornvin-muted">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-hornvin-blue" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={120}>
                <div className="rounded-2xl border border-hornvin-red/25 bg-gradient-to-br from-hornvin-red-tint to-hornvin-white p-6 text-center shadow-sm sm:p-8 md:p-10">
                  <p className="text-base font-medium text-hornvin-black">Ready to talk to our team?</p>
                  <Link
                    href={`mailto:${email}?subject=Hornvin%20enquiry`}
                    className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-hornvin-red px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-hornvin-red/25 transition hover:bg-hornvin-red-hover sm:w-auto"
                  >
                    Contact Now for Expert Assistance
                  </Link>
                  <p className="mt-4 text-xs text-hornvin-muted">
                    Or call{" "}
                    <a href={`tel:${phoneTel}`} className="font-medium text-hornvin-blue hover:text-hornvin-blue-hover hover:underline">
                      {phoneDisplay}
                    </a>
                  </p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={60}>
                <p className="text-center text-sm text-hornvin-muted">
                  <Link href="/" className="font-medium text-hornvin-blue hover:text-hornvin-blue-hover hover:underline">
                    ← Back to home
                  </Link>
                </p>
              </RevealOnScroll>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
