import { Gem, Mic, Store, type LucideIcon } from "lucide-react";
import { ArrowButton, CheckDot } from "./ui";

type Opportunity = {
  n: string;
  icon: LucideIcon;
  title: string;
  body: string;
  points: string[];
  featured?: boolean;
};

const ITEMS: Opportunity[] = [
  {
    n: "01",
    icon: Store,
    title: "Business stall",
    body: "Exhibit your products and services to 1,000+ potential customers.",
    points: ["3×3 metre exhibition space", "Company branding", "Product showcase", "Direct customer interaction"],
  },
  {
    n: "02",
    icon: Gem,
    title: "BK Club membership",
    body: "Join the BK Club ecosystem to grow your network, brand and event access.",
    points: [
      "Premium Club and Digital Access plans",
      "2 years of business community access",
      "Networking and branding exposure",
      "Exclusive member-focused opportunities",
    ],
    featured: true,
  },
  {
    n: "03",
    icon: Mic,
    title: "Panel discussion",
    body: "Share your expertise as a panelist in industry discussions.",
    points: ["Panelist position", "Industry recognition", "Thought leadership", "Media exposure"],
  },
];

export default function Opportunities() {
  return (
    <section className="py-16 lg:pt-[83px] lg:pb-[84px]">
      <div className="container-page">
        <div className="mx-auto max-w-[620px] text-center">
          <p className="kicker text-teal">Grow with us</p>
          <h2 className="mt-4 text-[36px] leading-[1.15] tracking-[-0.02em] sm:text-[48px] lg:text-[60px] lg:leading-[78px]">
            Business opportunities.
          </h2>
          <p className="mt-5 text-[16px] leading-[28px] text-muted sm:text-[17px]">
            Explore various opportunities to propel your business forward, connect with visionary
            investors, and showcase your brand to the right audience.
          </p>
        </div>

        <div className="mt-12 grid gap-[14px] md:grid-cols-2 lg:mt-[60px] lg:grid-cols-3">
          {ITEMS.map(({ n, icon: Icon, title, body, points, featured }) => (
            <article
              key={n}
              className={`relative flex flex-col overflow-hidden rounded-[4px] p-7 sm:p-[34px] ${
                featured
                  ? "bg-deep text-white before:pointer-events-none before:absolute before:-top-[120px] before:right-[-120px] before:size-[320px] before:rounded-full before:bg-[radial-gradient(circle,rgba(61,186,95,0.35),transparent_70%)]"
                  : "bg-white"
              } ${featured ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <div className="relative flex items-start justify-between">
                <span
                  className={`flex size-16 items-center justify-center rounded-2xl ${
                    featured ? "bg-brand text-ink" : "bg-mint text-brand-text"
                  }`}
                >
                  <Icon className="size-7" strokeWidth={1.75} />
                </span>
                <span className={`text-[13px] ${featured ? "text-white/60" : "text-muted"}`}>{n}</span>
              </div>

              <h3 className="relative mt-10 text-[34px] leading-[42px] tracking-[-0.02em] lg:mt-[60px] lg:text-[40px]">
                {title}
              </h3>
              <p
                className={`relative mt-3 text-[15px] leading-[25px] ${featured ? "text-white/70" : "text-muted"}`}
              >
                {body}
              </p>

              <ul
                className={`relative mt-7 flex flex-col gap-[13px] border-t pt-[23px] ${
                  featured ? "border-white/10" : "border-line"
                }`}
              >
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[15px] leading-[18px] font-medium">
                    <CheckDot tone={featured ? "green" : "mint"} />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto pt-10 lg:pt-[52px]">
                <ArrowButton href="#contact" variant={featured ? "green" : "dark"}>
                  Apply now
                </ArrowButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
