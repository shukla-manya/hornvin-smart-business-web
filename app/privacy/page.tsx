import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Privacy Policy | Hornvin",
  description: "How Hornvin collects, uses, and protects your personal information when you contact us.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 flex-1">
        <article className="border-b border-hornvin-border bg-hornvin-white pt-24 sm:pt-28">
          <div className="mx-auto max-w-3xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] py-12 sm:px-6 sm:py-20 lg:px-8">
            <RevealOnScroll>
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-hornvin-black sm:text-4xl md:text-5xl">
                Privacy Policy
              </h1>
            </RevealOnScroll>
            <div className="mt-10 space-y-6 text-base leading-relaxed text-hornvin-muted">
              <RevealOnScroll delay={60}>
                <p>We respect your privacy and are committed to protecting your personal information.</p>
              </RevealOnScroll>
              <RevealOnScroll delay={100}>
                <p>
                  We collect basic details such as name, email, and phone number only when you contact us. This
                  information is used strictly for communication and support purposes.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={140}>
                <p>We do not sell or share your data with third parties.</p>
              </RevealOnScroll>
              <RevealOnScroll delay={180}>
                <p>
                  We implement security measures to protect your data, though no online system can guarantee complete
                  security.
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
