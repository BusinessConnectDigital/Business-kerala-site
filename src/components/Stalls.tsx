import Image from "next/image";
import { ArrowButton, CheckDot, SectionHeading } from "./ui";

const INCLUDES = [
  "2 chairs and 1 table",
  "Lights with name board",
  "Carpeted floor",
  "10 ft wide passages",
  "Air-conditioned options",
];

const BENEFITS = [
  { title: "Showcase your products", body: "Present your products to a vast and targeted audience." },
  { title: "New connections", body: "Establish new connections and generate business leads." },
  { title: "Industry trends", body: "Stay updated on industry trends and competitor activity." },
  { title: "Brand visibility", body: "Enhance your brand visibility and reputation." },
];

const OPTIONS = [
  "Exhibition stalls",
  "Product demonstrations",
  "Sponsorship packages",
  "Conference sessions",
  "Product launch",
  "Panel discussion",
];

const CATEGORIES_A = [
  "Machinery", "Electronics", "Garments", "Medical", "FMCG", "Footwear",
  "Building Material", "IT", "Wedding", "Education", "Property", "Luxury Home Decor",
];
const CATEGORIES_B = [
  "Food Stalls", "Bakers", "Fashion Walk", "Cake Walk", "Fashion and Beauty", "Automobile",
  "Furniture", "Travel & Tourism", "Home Appliances", "Event Management", "Home Decor", "Other Sectors",
];

function CategoryRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee-mask flex overflow-hidden">
      <ul
        className={`flex w-max gap-2 pr-2 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      >
        {[...items, ...items].map((c, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="flex h-[46px] items-center rounded-full border border-line bg-white px-[22px] text-[17px] font-medium whitespace-nowrap"
          >
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Stalls() {
  return (
    <section id="stalls" className="pt-12 pb-16 lg:pt-[63px] lg:pb-[100px]">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[590px]">
            <p className="kicker text-teal">Exhibitors &amp; sponsors</p>
            <SectionHeading className="mt-4 lg:leading-[82px]">Book your stall at the expo.</SectionHeading>
          </div>
          <p className="max-w-[500px] text-[15px] leading-[29px] text-muted lg:mr-[90px]">
            Reserve your space at South India’s largest B2B &amp; B2C Trade Expo 2026: 200+ brand
            stalls across 1 lakh sq ft, 7,000+ visitors and three days of high-value business
            collaborations.
          </p>
        </div>

        <div className="mt-10 grid gap-[18px] lg:mt-14 lg:grid-cols-[733fr_489fr]">
          <div className="rounded-[4px] border border-line bg-white p-px">
            <Image
              src="/images/stall-layout.jpg"
              alt="Trade Expo 2026 stall layout map at Kaloor Stadium with premium, A, B and C category stalls"
              width={1600}
              height={860}
              sizes="(min-width: 1024px) 732px, 100vw"
              className="h-auto w-full"
            />
            <p className="m-[15px] inline-flex rounded-full bg-surface px-[13px] py-2 text-[12px] leading-[15px] font-medium">
              Stall layout · Kaloor Stadium
            </p>
          </div>

          <div className="rounded-[4px] bg-ink p-6 text-white sm:p-[30px]">
            <p className="kicker text-brand-light">Every stall includes</p>
            <h3 className="mt-[18px] text-[26px] leading-[32px] font-medium sm:text-[28px]">
              Ready to exhibit from day one.
            </h3>
            <ul className="mt-[18px] flex flex-col gap-3">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-center gap-3 text-[15px] leading-[18px]">
                  <CheckDot tone="green" />
                  {i}
                </li>
              ))}
            </ul>
            <div className="mt-[18px] border-t border-white/10 pt-[19px]">
              <p className="text-[13px] leading-5 text-white/60">Stall booking &amp; more</p>
              <a href="tel:+917511188200" className="text-[24px] leading-[27px] font-medium">
                +91 75111 88200
              </a>
            </div>
            <ArrowButton href="https://wa.me/917511188200" variant="green" className="mt-[18px]">
              Book on WhatsApp
            </ArrowButton>
          </div>
        </div>

        {/* Benefits */}
        <div className="mt-14 grid gap-y-8 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <div
              key={b.title}
              className={`pt-[30px] sm:pr-[26px] ${i > 0 ? "lg:border-l lg:border-line lg:pl-[27px]" : ""} ${
                i % 2 === 1 ? "sm:border-l sm:border-line sm:pl-[27px]" : ""
              }`}
            >
              <p className="text-[12px] leading-4 text-brand-text">0{i + 1}</p>
              <h4 className="mt-10 text-[22px] leading-[28px] font-medium">{b.title}</h4>
              <p className="mt-2 text-[14px] leading-[25px] text-muted">{b.body}</p>
            </div>
          ))}
        </div>

        {/* Participation options */}
        <div className="mt-11 flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-2">
          <p className="kicker shrink-0 text-teal lg:mr-2">Participation options</p>
          <ul className="flex flex-wrap gap-2">
            {OPTIONS.map((o) => (
              <li
                key={o}
                className="flex h-10 items-center rounded-full border border-line bg-white px-[19px] text-[14px] font-medium"
              >
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Stall categories */}
      <div aria-label="Stall categories" className="mt-10 flex flex-col gap-[9px]">
        <CategoryRow items={CATEGORIES_A} reverse />
        <CategoryRow items={CATEGORIES_B} />
      </div>
    </section>
  );
}
