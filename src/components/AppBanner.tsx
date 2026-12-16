import { Apple, Play } from "lucide-react";

export default function AppBanner() {
  return (
    <div className="flex flex-col gap-6 rounded-[28px] bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between md:px-12">
      <div>
        <h2 className="text-[26px] leading-[34px] tracking-[-0.01em] text-teal-dark sm:text-[30px]">
          Get the BK Connect app
        </h2>
        <p className="mt-2 text-[15px] leading-[22px] text-muted">
          Book passes, claim member deals and connect with members, all from your phone.
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <a
          href="#"
          className="flex h-[52px] items-center gap-2.5 rounded-[12px] bg-black px-4 text-white"
        >
          <Play className="size-5" />
          <span className="flex flex-col leading-none">
            <span className="text-[9px] uppercase">Get it on</span>
            <span className="text-[17px] font-bold">Google Play</span>
          </span>
        </a>
        <a
          href="#"
          className="flex h-[52px] items-center gap-2.5 rounded-[12px] bg-black px-4 text-white"
        >
          <Apple className="size-5" />
          <span className="flex flex-col leading-none">
            <span className="text-[9px]">Download on the</span>
            <span className="text-[17px] font-bold">App Store</span>
          </span>
        </a>
      </div>
    </div>
  );
}
