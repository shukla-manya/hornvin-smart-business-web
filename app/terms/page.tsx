import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Terms of Service | Hornvin",
  description: "Terms governing use of the Hornvin website and communications with Hornvin.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="min-w-0 flex-1">
        <article className="border-b border-hornvin-border bg-hornvin-white pt-24 sm:pt-28">
          <div className="mx-auto max-w-3xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] py-12 sm:px-6 sm:py-20 lg:px-8">
            <RevealOnScroll>
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-hornvin-black sm:text-4xl md:text-5xl">
                Terms of Service
              </h1>
            </RevealOnScroll>
            <div className="mt-10 space-y-6 text-base leading-relaxed text-hornvin-muted">
              <RevealOnScroll delay={60}>
                <p>
                  By accessing this website, you agree to use it only for lawful purposes and in a way that does not
                  infringe the rights of others or restrict their use of the site.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={100}>
                <p>
                  Product descriptions and technical information are provided for general guidance. Specifications and
                  availability may change; always confirm suitability for your equipment with our team before use.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={140}>
                <p>
                  Hornvin and its licensors retain all rights in branding, content, and materials on this site unless
                  otherwise stated. Unauthorised copying or distribution is not permitted.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={180}>
                <p>
                  To the fullest extent permitted by law, Hornvin is not liable for any indirect or consequential loss
                  arising from use of the website or reliance on its content. Nothing in these terms limits liability
                  that cannot be limited under applicable law.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={220}>
                <p>
                  We may update these terms from time to time. Continued use of the site after changes constitutes
                  acceptance of the revised terms. For questions, contact us via the details on our{" "}
                  <Link href="/contact" className="font-medium text-hornvin-blue hover:text-hornvin-blue-hover hover:underline">
                    contact page
                  </Link>
                  .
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
