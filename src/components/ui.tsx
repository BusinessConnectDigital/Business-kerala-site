import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";

type PillButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "dark" | "green" | "light";
  className?: string;
};

/** Pill link with a trailing circular arrow, used for most CTAs. */
export function ArrowButton({
  href,
  children,
  variant = "dark",
  className = "",
}: PillButtonProps) {
  const styles = {
    dark: { btn: "bg-ink text-white hover:bg-[#0b3344]", dot: "bg-brand text-ink" },
    green: { btn: "bg-brand text-ink hover:bg-[#48c86b]", dot: "bg-ink text-white" },
    light: {
      btn: "bg-white text-ink shadow-[0_8px_24px_rgba(4,32,46,0.08)] hover:bg-[#f2f5f4]",
      dot: "bg-brand text-ink",
    },
  }[variant];

  return (
    <a
      href={href}
      className={`group inline-flex h-[52px] shrink-0 items-center gap-3 rounded-full pl-6 pr-[9px] text-[15px] font-bold transition-colors ${styles.btn} ${className}`}
    >
      {children}
      <span
        className={`flex size-[34px] items-center justify-center rounded-full transition-transform group-hover:translate-x-0.5 ${styles.dot}`}
      >
        <ArrowRight className="size-4" strokeWidth={2.25} />
      </span>
    </a>
  );
}

export function CheckDot({
  tone = "mint",
}: {
  tone?: "mint" | "green" | "dark-mint";
}) {
  const cls = {
    mint: "bg-mint text-brand-text",
    green: "bg-brand text-white",
    "dark-mint": "bg-brand/20 text-brand-light",
  }[tone];
  return (
    <span
      className={`flex size-[22px] shrink-0 items-center justify-center rounded-full ${cls}`}
    >
      <Check className="size-3" strokeWidth={3} />
    </span>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-[36px] leading-[1.15] font-normal tracking-[-0.02em] sm:text-[44px] lg:text-[56px] lg:leading-[72px] ${className}`}
    >
      {children}
    </h2>
  );
}
