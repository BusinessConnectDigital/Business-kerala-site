import Image from "next/image";
import { Apple, Play } from "lucide-react";

export default function AppDownload() {
  return (
    <section id="download" className="py-16 lg:pt-[74px] lg:pb-[74px]">
      <div className="container-narrow grid items-center gap-12 lg:grid-cols-[423px_612px] lg:justify-between">
        <div>
          <h2 className="text-[36px] leading-[1.15] tracking-[-0.02em] sm:text-[44px] lg:text-[52px] lg:leading-[61px]">
            Your community
            <br />
            is waiting.
          </h2>
          <p className="mt-4 max-w-[423px] text-[16px] leading-[25px] text-muted">
            Download BK Connect, apply for membership and start meeting the people who help your
            business grow.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#"
              aria-label="Get it on Google Play"
              className="flex h-[52px] items-center gap-2.5 rounded-xl bg-black pr-5 pl-[19px] text-white"
            >
              <Play className="size-[22px]" strokeWidth={1.75} />
              <span className="flex flex-col leading-none">
                <span className="text-[9px] uppercase">Get it on</span>
                <span className="mt-0.5 text-[17px] font-medium">Google Play</span>
              </span>
            </a>
            <a
              href="#"
              aria-label="Download on the App Store"
              className="flex h-[52px] items-center gap-2.5 rounded-xl bg-black pr-5 pl-[19px] text-white"
            >
              <Apple className="size-[22px]" strokeWidth={1.75} />
              <span className="flex flex-col leading-none">
                <span className="text-[9px]">Download on the</span>
                <span className="mt-0.5 text-[17px] font-medium">App Store</span>
              </span>
            </a>
          </div>
          <p className="mt-7 text-[13px] leading-[17px] text-muted">
            Free to download. Membership plans from ₹1,999 + GST for 2 years.
          </p>
        </div>

        <div className="relative h-[460px] overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#eef8f2_0%,#d7eee0_100%)] sm:h-[560px]">
          <div className="absolute top-[56px] left-1/2 w-[290px] -translate-x-[40%] rotate-[8deg] sm:top-[69px] sm:w-[365px] sm:-translate-x-[30%] lg:left-[288px] lg:translate-x-0">
            <div className="rounded-[52px] bg-[#0c3f4f] p-[10px] shadow-[0_40px_80px_rgba(4,32,46,0.3)]">
              <Image
                src="/images/app-home.png"
                alt="Ad placements on the BK Connect home screen"
                width={197}
                height={426}
                sizes="343px"
                className="h-auto w-full rounded-[44px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
