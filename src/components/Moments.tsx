import Image from "next/image";

const FIGURES = [
  { src: "/images/poster-date-changed.jpg", caption: "Trade Expo · now three days, 18–20 Dec" },
  { src: "/images/gallery-expo-floor.jpg", caption: "Expo floor, Calicut Trade Centre" },
  { src: "/images/poster-stall-bookings.jpg", caption: "Stall bookings are open" },
  { src: "/images/gallery-exhibitors.jpg", caption: "Exhibitor stalls" },
  { src: "/images/poster-franchise.jpg", caption: "Franchise · dealership · distribution" },
  { src: "/images/gallery-machinery.jpg", caption: "Machinery and equipment" },
  { src: "/images/gallery-food.jpg", caption: "Food and lifestyle stalls" },
];

export default function Moments() {
  return (
    <section className="overflow-hidden bg-ink pt-16 pb-16 text-white lg:pt-[110px] lg:pb-[121px]">
      <div className="container-page text-center">
        <p className="kicker text-brand-light">Moments &amp; highlights</p>
        <h2 className="mt-4 text-[34px] leading-[1.15] tracking-[-0.02em] sm:text-[48px] lg:text-[60px] lg:leading-[72px]">
          Business is better when shared.
        </h2>
        <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[28px] text-white/50">
          The expo floor, delegate networking and brand presentations from Business Kerala’s past
          expos.
        </p>
      </div>

      <div className="mt-12 lg:mt-[60px]">
        <ul className="animate-marquee flex w-max gap-4 pr-4 [animation-duration:60s] hover:[animation-play-state:paused]">
          {[...FIGURES, ...FIGURES].map((f, i) => (
            <li key={i} aria-hidden={i >= FIGURES.length} className={`w-[240px] shrink-0 sm:w-[330px] ${i % 2 ? "pt-[50px]" : "pb-[50px]"}`}>
              <figure>
                <div className="relative aspect-[330/410] overflow-hidden bg-white/5">
                  <Image src={f.src} alt={f.caption} fill sizes="330px" className="object-cover" />
                </div>
                <figcaption className="mt-3 text-[13px] leading-4 text-white/80">{f.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
