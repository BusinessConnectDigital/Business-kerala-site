import Image from "next/image";

type Sponsor = {
  role: string;
  name: string;
  /** Initials shown in the coloured tile, or an image logo */
  mark?: string;
  logo?: string;
  tile: string;
};

const ROW_ONE: Sponsor[] = [
  { role: "Powered by", name: "Kaps", mark: "KA", tile: "bg-gradient-to-br from-[#7fc8c0] to-[#d4ece8] text-white" },
  { role: "Powered by", name: "Golden Dreams", logo: "/images/partner-upside.jpg", tile: "bg-white" },
  { role: "Global partner", name: "Zint International", logo: "/images/partner-fuse.jpg", tile: "bg-white" },
  { role: "Associate partner", name: "BK Club", tile: "bg-[#3cb54a]" },
  { role: "Co-powered by", name: "Payback", tile: "bg-[#0057a8]" },
  { role: "Solar partner", name: "Mostvisiontech India", tile: "bg-[#f5a000]" },
  { role: "Partner", name: "Startup Stories", tile: "bg-[#ffd6dc]" },
];

const ROW_TWO: Sponsor[] = [
  { role: "Partner", name: "Beeka", mark: "BE", tile: "bg-[#ffe1e6] text-[#e2506a]" },
  { role: "Partner", name: "Voxbay", tile: "bg-[#2563eb]" },
  { role: "Partner", name: "Millionaires Kerala", tile: "bg-[#0a3a52]" },
  { role: "Partner", name: "UrbanChat", tile: "bg-[#1ea7e8]" },
  { role: "Partner", name: "Zentroniq", tile: "bg-[#16a34a]" },
  { role: "Partner", name: "Zentroniq", tile: "bg-[#16a34a]" },
  { role: "Partner", name: "Zentroniq", tile: "bg-[#16a34a]" },
  { role: "Partner", name: "Zentroniq", mark: "ZQ", tile: "bg-[#a7e2b8] text-white" },
];

function Chip({ s }: { s: Sponsor }) {
  return (
    <div className="flex h-[68px] shrink-0 items-center gap-3 rounded-2xl border border-line bg-white py-[11px] pr-5 pl-[11px]">
      <span
        className={`flex size-[46px] shrink-0 items-center justify-center overflow-hidden rounded-xl text-[15px] font-bold ${s.tile}`}
      >
        {s.logo ? (
          <Image src={s.logo} alt="" width={46} height={46} className="size-full object-contain" />
        ) : (
          s.mark
        )}
      </span>
      <span className="flex flex-col">
        <span className="kicker text-[9px] leading-3 text-muted">{s.role}</span>
        <span className="text-[17px] leading-[22px] font-medium whitespace-nowrap text-ink">
          {s.name}
        </span>
      </span>
    </div>
  );
}

function MarqueeRow({ items, reverse }: { items: Sponsor[]; reverse?: boolean }) {
  return (
    <div className="marquee-mask flex overflow-hidden">
      <div
        className={`flex w-max gap-3 pr-3 ${reverse ? "animate-marquee-reverse" : "animate-marquee"} hover:[animation-play-state:paused]`}
      >
        {[...items, ...items].map((s, i) => (
          <Chip key={i} s={s} />
        ))}
      </div>
    </div>
  );
}

export default function Sponsors() {
  return (
    <section aria-labelledby="sponsors-title" className="pt-16 pb-14 sm:pt-[100px] sm:pb-[52px]">
      <div className="mx-auto flex max-w-[1161px] flex-col gap-3 px-5 md:flex-row md:items-end md:justify-between md:px-8 xl:px-0">
        <div>
          <p className="kicker text-teal">Sponsors &amp; partners</p>
          <h2 id="sponsors-title" className="mt-2 text-[20px] leading-[30px] font-bold text-ink sm:text-[22px]">
            Powered by brands building Kerala’s business.
          </h2>
        </div>
        <p className="text-[13px] leading-[17px] text-muted">
          Presented by Business Kerala · Powered by Kaps &amp; Golden Dreams
        </p>
      </div>

      <div className="mt-7 flex flex-col gap-4">
        <MarqueeRow items={ROW_ONE} />
        <MarqueeRow items={ROW_TWO} reverse />
      </div>
    </section>
  );
}
