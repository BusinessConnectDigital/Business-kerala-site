import Image from "next/image";
import { SectionHeading } from "./ui";

const STATS = [
  { label: "Business members", value: "1L+", caption: "members your brand can reach" },
  { label: "Brand stalls", value: "200+", caption: "at the Trade Expo 2026" },
  { label: "Expected visitors", value: "7K+", caption: "across three days in Kochi" },
  { label: "Districts", value: "14", caption: "connected through BK Club" },
];

const POSTERS = [
  {
    src: "/images/poster-date-changed.jpg",
    alt: "Trade Expo poster: new dates 18, 19, 20 December at Kochi Kaloor Stadium",
    title: "Now a three-day expo",
    meta: "18, 19 & 20 December · Kaloor Stadium",
    tag: "Stalls · Seminars · Investors meetup",
  },
  {
    src: "/images/poster-stall-bookings.jpg",
    alt: "Poster: book your stalls today",
    title: "Stall bookings are open",
    meta: "3 × 3 m space · branding · product showcase",
    tag: "Call +91 75111 88200",
  },
  {
    src: "/images/poster-franchise.jpg",
    alt: "Poster: franchise, dealership and distribution",
    title: "Franchise, dealership & distribution",
    meta: "The business world on one stage",
    tag: "Business stalls · Training · Awards",
  },
];

export default function Community() {
  return (
    <section id="about" className="bg-ink text-white">
      {/* Intro split */}
      <div className="grid lg:grid-cols-[768fr_672fr]">
        <div className="bg-[linear-gradient(135deg,#006e6f_0%,#0b8466_55%,#1f9e59_100%)] px-5 py-14 md:px-8 lg:py-[70px] lg:pr-[60px] lg:pl-[60px] xl:pl-[max(60px,calc((100vw-1440px)/2+60px))]">
          <p className="kicker text-white/85">The BK Club community</p>
          <SectionHeading className="mt-10 max-w-[648px] text-white lg:mt-[57px]">
            A community built for what’s next.
          </SectionHeading>
          <p className="mt-8 max-w-[430px] text-[14px] leading-[29px] text-white/85 lg:mt-[57px]">
            Business owners · Professionals · Freelancers · Investors · Members across all 14
            districts of Kerala.
          </p>
        </div>
        <div className="relative min-h-[280px] sm:min-h-[380px] lg:min-h-[470px]">
          <Image
            src="/images/community-visitors.jpg"
            alt="Visitors at a Business Kerala expo"
            fill
            sizes="(min-width: 1024px) 47vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="container-page">
        <dl className="grid grid-cols-2 border-b border-white/10 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`px-4 pt-7 pb-8 sm:px-[30px] lg:pb-[66px] ${
                i % 2 === 1 ? "border-l border-white/10" : ""
              } ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l" : ""
              }`}
            >
              <dt className="kicker text-[10px] text-white/60">{s.label}</dt>
              <dd className="mt-6 text-[56px] leading-none font-light tracking-[-0.04em] sm:text-[72px] lg:mt-[70px] lg:text-[90px]">
                {s.value}
              </dd>
              <dd className="mt-3 text-[13px] leading-5 text-white/60 sm:text-[14px]">{s.caption}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Featured posters */}
      <div id="events" className="container-page pt-14 pb-16 lg:pt-[101px] lg:pb-[90px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
            <p className="kicker text-brand-light">Featured</p>
            <SectionHeading className="mt-4 text-white">
              Everything happening at the expo.
            </SectionHeading>
          </div>
          <p className="max-w-[360px] text-[15px] leading-[28px] text-white/50">
            Real posters from Business Kerala. Book a stall, find a franchise partner or just come
            to explore.
          </p>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-[18px] lg:mt-14 lg:grid-cols-3">
          {POSTERS.map((p) => (
            <a key={p.title} href="#stalls" className="group block">
              <div className="overflow-hidden rounded-[4px] bg-white/5">
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={344}
                  height={430}
                  sizes="(min-width: 1024px) 401px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[401/502] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <span className="mt-[18px] block h-[3px] w-7 bg-brand" />
              <h3 className="mt-[14px] text-[22px] leading-[30px] font-medium">{p.title}</h3>
              <p className="mt-1 text-[14px] leading-[17px] text-white/60">{p.meta}</p>
              <p className="kicker mt-3 text-[11px] text-brand-light">{p.tag}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
