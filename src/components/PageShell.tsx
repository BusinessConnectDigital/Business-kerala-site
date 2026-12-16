import Link from "next/link";
import type { ReactNode } from "react";
import Header from "./Header";

export function AnnouncementBar() {
  return (
    <div className="bg-brand px-5 py-2.5 text-center text-[13px] leading-[18px] text-ink">
      Indian B2B &amp; B2C Trade Expo 2026 is coming to Kaloor Stadium, Kochi — visitor passes are
      now open.{" "}
      <Link href="/events" className="ml-1 font-bold whitespace-nowrap underline underline-offset-2">
        Get your pass
      </Link>
    </div>
  );
}

/** Teal gradient page hero shared by the inner pages. */
export function PageHero({
  title,
  subtitle,
  announcement = false,
  className = "pb-[72px] sm:pb-[100px]",
  subtitleClassName = "max-w-[560px]",
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  announcement?: boolean;
  className?: string;
  subtitleClassName?: string;
}) {
  return (
    <section
      id="top"
      className={`bg-[linear-gradient(115deg,#00696f_0%,#045461_45%,#023548_100%)] ${className}`}
    >
      {announcement && <AnnouncementBar />}
      <Header />
      <div className="mx-auto max-w-[760px] px-5 pt-12 text-center text-white sm:pt-[60px]">
        <h1 className="text-[40px] leading-[1.12] tracking-[-0.02em] sm:text-[56px] lg:text-[64px] lg:leading-[80px]">
          {title}
        </h1>
        {subtitle && (
          <p className={`mx-auto mt-5 ${subtitleClassName} text-[16px] leading-[26px] text-white/85 sm:text-[17px] sm:leading-[27px]`}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
