import Link from "next/link";
import { Logo } from "./Logo";

const phoneDisplay = "+91 99536 14892";
const phoneTel = "+919953614892";
const email = "support.hornvin@gmail.com";

const social = [
  { label: "Instagram", href: "https://www.instagram.com/hornvin/" },
  { label: "Facebook", href: "https://www.facebook.com/hornvin/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/hornvin/" },
  { label: "YouTube", href: "https://www.youtube.com/@Hornvin" },
] as const;

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 border-t border-hornvin-border bg-hornvin-white pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:scroll-mt-24">
      <div className="mx-auto max-w-6xl px-[max(1rem,env(safe-area-inset-left),env(safe-area-inset-right))] py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-4 max-w-md text-sm font-semibold leading-snug text-hornvin-black sm:max-w-xs">
              Powering Performance with Advanced Protection
            </p>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-hornvin-muted">Quick links</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-hornvin-muted hover:text-hornvin-blue-hover">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-hornvin-muted hover:text-hornvin-blue-hover">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-hornvin-muted hover:text-hornvin-blue-hover">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-hornvin-muted hover:text-hornvin-blue-hover">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-hornvin-muted">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-hornvin-muted">
              <li>
                <a href={`tel:${phoneTel}`} className="inline-flex items-center gap-2 hover:text-hornvin-blue-hover">
                  <span aria-hidden>📞</span>
                  {phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-start gap-2 break-all hover:text-hornvin-blue-hover"
                >
                  <span aria-hidden>📧</span>
                  {email}
                </a>
              </li>
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-hornvin-muted">Social</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-hornvin-muted hover:text-hornvin-blue-hover"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-hornvin-border pt-8 text-sm">
          <Link href="/privacy" className="text-hornvin-muted hover:text-hornvin-blue-hover">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-hornvin-muted hover:text-hornvin-blue-hover">
            Terms of Service
          </Link>
        </div>

        <p className="mt-8 text-center text-xs text-hornvin-muted">© 2026 Hornvin. All rights reserved.</p>
      </div>
    </footer>
  );
}
