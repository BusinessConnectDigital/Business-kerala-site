import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowRight } from "lucide-react";
import Header from "./Header";

const bannerAlt = "Indian B2B & B2C Trade Expo 2026 banner";
const desktopSizes = "(min-width: 1304px) 1214px, 100vw";

// Wide banner on tablet/desktop, portrait poster on phones.
const {
  props: { srcSet: desktopSrcSet },
} = getImageProps({
  src: "/images/expo-banner.jpg",
  alt: bannerAlt,
  width: 1600,
  height: 860,
  sizes: desktopSizes,
});
const { props: mobileImg } = getImageProps({
  src: "/images/expo-banner-mobile.jpg",
  alt: bannerAlt,
  width: 1080,
  height: 1440,
  sizes: "100vw",
  loading: "eager",
  fetchPriority: "high",
});

export default function Hero() {
  return (
    <section id="top" className="relative">
      {/* Gradient backdrop (807px tall in the design) */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[760px] bg-[linear-gradient(115deg,#00696f_0%,#045461_45%,#023548_100%)] sm:h-[807px]"
      />

      <div className="relative">
        {/* Announcement bar */}
        <div className="bg-brand px-5 py-2.5 text-center text-[13px] leading-[18px] text-ink">
          Indian B2B &amp; B2C Trade Expo 2026 is coming to Kaloor Stadium, Kochi — visitor
          passes are now open.{" "}
          <Link href="/events" className="ml-1 font-bold whitespace-nowrap underline underline-offset-2">
            Get your pass
          </Link>
        </div>

        <Header />

        {/* Hero copy */}
        <div className="mx-auto flex max-w-[760px] flex-col items-center px-5 pt-14 text-center text-white sm:pt-[72px]">
          <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-[5px] pr-4 pl-[6px] backdrop-blur-md">
            <span className="rounded-full bg-brand px-3 py-1.5 text-[12px] leading-4 font-bold text-ink">
              New
            </span>
            <span className="text-[13px] sm:text-[14px]">
              Kerala’s business community, in one app
            </span>
          </div>

          <h1 className="mt-5 text-[46px] leading-[1.05] font-bold tracking-[-0.03em] min-[420px]:text-[52px] sm:text-[76px] sm:whitespace-nowrap lg:text-[96px] lg:leading-[107px]">
            Build Business
            <br />
            <span className="text-brand-light">Together</span>
          </h1>

          <p className="mt-5 max-w-[616px] text-[16px] leading-[26px] text-white/85 sm:text-[19px] sm:leading-[28px]">
            Meet entrepreneurs, book event passes and stalls, claim member deals and grow your
            business, all from your phone.
          </p>

          <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              href="#download"
              className="group flex h-14 w-full items-center justify-between gap-3 rounded-full bg-white pr-[9px] pl-[26px] text-[16px] font-bold text-ink shadow-[0_10px_30px_rgba(0,0,0,0.18)] sm:w-auto"
            >
              Download the app
              <span className="flex size-[38px] items-center justify-center rounded-full bg-brand transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="size-[17px]" strokeWidth={2.25} />
              </span>
            </a>
            <Link
              href="/join"
              className="flex h-14 w-full items-center justify-center rounded-full border border-white/20 bg-white/10 px-[25px] text-[16px] font-bold text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:w-auto"
            >
              Join as Member
            </Link>
          </div>
        </div>

        {/* Expo card */}
        <div className="container-page mt-14 sm:mt-[59px]">
          <div className="rounded-[24px] border border-white/60 bg-white/40 p-2 shadow-[0_30px_80px_rgba(4,32,46,0.18)] backdrop-blur-xl sm:rounded-[32px] sm:p-3">
            <Link
              href="/events"
              aria-label="Indian B2B & B2C Trade Expo 2026 at Kaloor Stadium, Kochi, 18 to 20 December 2026, 11 AM to 8 PM"
              className="block overflow-hidden rounded-t-[18px] sm:rounded-t-[22px]"
            >
              <picture>
                <source media="(min-width: 640px)" srcSet={desktopSrcSet} sizes={desktopSizes} />
                {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
                <img {...mobileImg} className="h-auto w-full" />
              </picture>
            </Link>

            <div className="grid grid-cols-2 overflow-hidden rounded-b-[18px] bg-[linear-gradient(100deg,#0a5c63_0%,#053a4c_55%,#04202e_100%)] text-white sm:rounded-b-[22px] md:grid-cols-[1fr_1.3fr_1fr]">
              <div className="flex items-end gap-3 px-5 py-6 sm:px-8 md:py-8">
                <span className="text-[44px] leading-none font-light tracking-[-0.03em] text-[#8de0a6] sm:text-[64px] lg:text-[76px]">
                  200+
                </span>
                <span className="kicker mb-1 text-[9px] text-white/70">Brand stalls</span>
              </div>

              <div className="order-last col-span-2 border-t border-white/10 px-5 py-5 text-center text-[13px] leading-[22px] text-white/80 sm:text-[14px] md:order-none md:col-span-1 md:flex md:flex-col md:justify-center md:border-t-0 md:border-l md:py-8">
                <p>December 18–20, 2026 · 11:00 AM – 8:00 PM</p>
                <p>Kaloor International Stadium · Kochi, Kerala</p>
              </div>

              <div className="flex flex-col items-end justify-center border-l border-white/10 px-5 py-6 text-right sm:px-8 md:py-8">
                <span className="text-[44px] leading-none font-light tracking-[-0.03em] sm:text-[64px] lg:text-[76px]">
                  7,000+
                </span>
                <span className="kicker mt-2 text-[9px] text-white/70">Expected visitors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
