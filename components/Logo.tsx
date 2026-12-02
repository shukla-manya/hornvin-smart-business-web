import Image from "next/image";
import { HORNVIN_LOGO_URL } from "@/lib/hornvin-brand";

type LogoVariant = "light" | "dark";

export function Logo({ className = "", variant = "light" }: { className?: string; variant?: LogoVariant }) {
  const wrap =
    variant === "light"
      ? "rounded-lg bg-white/95 px-2 py-1 shadow-md shadow-black/20 ring-1 ring-white/30"
      : "rounded-lg bg-hornvin-white px-2 py-1 shadow-sm ring-1 ring-hornvin-border";

  return (
    <span className={`inline-flex items-center ${wrap} ${className}`}>
      <Image
        src={HORNVIN_LOGO_URL}
        alt="Hornvin"
        width={200}
        height={200}
        className="h-7 w-auto max-w-[9.5rem] object-contain object-left sm:h-9 sm:max-w-none"
        sizes="(max-width: 640px) 110px, 160px"
      />
    </span>
  );
}
