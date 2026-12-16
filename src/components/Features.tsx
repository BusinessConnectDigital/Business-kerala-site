import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "./ui";

const JOBS = [
  { type: "Full-time", title: "Export Documentation Executive", company: "Bay Logistics · Kochi", pay: "₹3–4 LPA" },
  { type: "Hybrid", title: "Digital Marketing Lead", company: "GreenLeaf Ayurveda · Thrissur", pay: "₹5–7 LPA" },
  { type: "Internship", title: "Business Analyst Intern", company: "Spice Route Exports · Kochi", pay: "Stipend" },
  { type: "Part-time", title: "Event Coordinator", company: "BK Club · Kochi", pay: "[Pay]" },
];

const darkCard =
  "relative overflow-hidden rounded-[24px] bg-teal-dark p-[30px] text-white before:pointer-events-none before:absolute before:-top-24 before:-right-24 before:size-[320px] before:rounded-full before:bg-[radial-gradient(circle,rgba(1,112,123,0.55),transparent_70%)]";

function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-[250px] rounded-[40px] bg-ink p-[9px] shadow-[0_24px_60px_rgba(4,32,46,0.25)]">
      <Image
        src={src}
        alt={alt}
        width={1572}
        height={3408}
        sizes="232px"
        className="h-auto w-full rounded-[32px]"
      />
    </div>
  );
}

export default function Features() {
  return (
    <section className="pt-16 pb-16 lg:pt-[73px] lg:pb-[72px]">
      <div className="container-narrow">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="kicker inline-flex h-8 items-center gap-2 rounded-full border border-line bg-white px-[15px] text-[10px] text-ink">
              <span className="size-[7px] rounded-full bg-brand-text" />
              What’s inside
            </p>
            <SectionHeading className="mt-5 lg:mt-6 lg:text-[46px] lg:leading-[68px] xl:whitespace-nowrap">
              Everything your business <span className="text-brand-text">needs.</span>
            </SectionHeading>
          </div>
          <p className="max-w-[380px] text-[17px] leading-[31px] text-muted">
            One app for the events you attend, the people you meet, the deals you claim and the
            business you’re building.
          </p>
        </div>

        <div className="mt-9 flex flex-col gap-4">
          {/* Row 1 */}
          <div className="grid gap-4 md:grid-cols-2">
            <article className="h-[445px] overflow-hidden rounded-[24px] bg-white p-[30px]">
              <h3 className="text-[24px] leading-[31px] font-medium">Events, passes &amp; tickets</h3>
              <p className="mt-2.5 max-w-[373px] text-[15px] leading-[21px] text-muted">
                Pick a pass, register in seconds and keep your ticket on your phone.
              </p>
              <div className="mt-[34px] translate-x-0 md:translate-x-[60px]">
                <Phone src="/images/app-event.png" alt="BK Connect event screen" />
              </div>
            </article>

            <article
              className={`${darkCard} h-[445px] bg-[linear-gradient(135deg,#00505f_0%,#023c50_60%,#04202e_100%)]`}
            >
              <h3 className="relative text-[24px] leading-[31px] font-medium">
                A trusted business directory
              </h3>
              <p className="relative mt-2.5 max-w-[377px] text-[15px] leading-[21px] text-white/70">
                Browse verified member businesses by category and district, and enquire in one tap.
              </p>
              <div className="relative mt-[34px] translate-x-0 md:translate-x-[60px]">
                <Phone src="/images/app-directory.png" alt="BK Connect business profile screen" />
              </div>
            </article>
          </div>

          {/* Row 2 */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <article className={`${darkCard} flex min-h-[440px] flex-col`}>
              <h3 className="relative text-[24px] leading-[31px] font-medium">Member deals</h3>
              <p className="relative mt-2 text-[15px] leading-[21px] text-white/70">
                Offers from members and partner brands.
              </p>
              <div className="relative mt-auto rounded-[20px] border border-white/10 bg-white/5 px-5 pt-7 pb-[23px] text-center">
                <p className="kicker text-[11px] text-brand-light">Deal of the week</p>
                <p className="mt-1.5 text-[48px] leading-[56px] font-light">50% off</p>
                <p className="mt-0.5 text-[13px] text-white/70">UAE company setup for members</p>
                <div className="mt-[15px] flex flex-wrap justify-center gap-[5px]">
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium">
                    10% off freight
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium">
                    Free consult
                  </span>
                </div>
              </div>
            </article>

            <article className={`${darkCard} flex min-h-[440px] flex-col`}>
              <h3 className="relative text-[24px] leading-[31px] font-medium">Book a stall</h3>
              <p className="relative mt-2.5 text-[15px] leading-[21px] text-white/70">
                Exhibit at South India’s biggest B2B &amp; B2C trade expo.
              </p>
              <div className="relative mt-auto rounded-[20px] border border-white/10 bg-white/5 p-[17px]">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    ["200+", "Stalls"],
                    ["1 lakh", "Sq ft"],
                    ["7,000+", "Visitors"],
                  ].map(([v, l]) => (
                    <div key={l} className="rounded-xl bg-white/5 py-3 text-center">
                      <p className="text-[20px] leading-[29px] text-brand-light">{v}</p>
                      <p className="mt-1 text-[11px] text-white/60">{l}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-white/5 py-2.5 pr-3 pl-3">
                  <p className="text-[13px] leading-4">
                    <span className="block font-bold">Category A stall</span>
                    <span className="text-white/70">Kaloor Stadium, Kochi</span>
                  </p>
                  <a
                    href="#stalls"
                    className="rounded-full bg-[#0e6b62] px-3 py-1.5 text-[12px] font-bold text-brand-light"
                  >
                    Request
                  </a>
                </div>
              </div>
            </article>

            <article className={`${darkCard} flex min-h-[440px] flex-col md:col-span-2 lg:col-span-1`}>
              <h3 className="relative text-[24px] leading-[31px] font-medium">Community &amp; chat</h3>
              <p className="relative mt-2.5 max-w-[278px] text-[15px] leading-[21px] text-white/70">
                Ask, share and connect by chapter and district.
              </p>
              <div className="relative mt-auto rounded-[20px] border border-white/10 bg-white/5 p-[17px]">
                <p className="text-[12px] text-white/60">Community · now</p>
                <p className="mt-1.5 max-w-[250px] text-[16px] leading-5 font-bold">
                  Rahul is looking for a cold-chain partner in Kochi
                </p>
                <div className="mt-3.5 grid grid-cols-[150fr_110fr] gap-2">
                  <Link
                    href="/#download"
                    className="flex h-10 items-center justify-center rounded-full bg-white text-[13px] font-bold text-ink"
                  >
                    Chat with Rahul
                  </Link>
                  <button
                    type="button"
                    className="flex h-10 items-center justify-center rounded-full bg-white/10 text-[13px] font-bold"
                  >
                    Later
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Jobs */}
          <article className="grid gap-8 rounded-[24px] bg-white p-5 sm:p-[30px] lg:grid-cols-[1fr_556px] lg:items-center">
            <div className="lg:max-w-[360px]">
              <h3 className="text-[24px] leading-[31px] font-medium">Jobs at member businesses</h3>
              <p className="mt-2.5 text-[15px] leading-[22px] text-muted">
                Find full-time, part-time and internship roles, apply with your CV, or post openings
                and hire talent from the community.
              </p>
              <Link
                href="/#download"
                className="mt-[26px] inline-flex h-[54px] items-center rounded-full bg-teal px-[26px] text-[15px] font-bold text-white"
              >
                Browse jobs in the app
              </Link>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {JOBS.map((j) => (
                <div key={j.title} className="rounded-[18px] bg-surface p-[18px]">
                  <span className="inline-block rounded-full bg-white px-3 py-1.5 text-[12px] font-bold">
                    {j.type}
                  </span>
                  <p className="mt-3 text-[16px] leading-5 font-bold">{j.title}</p>
                  <p className="mt-1 text-[12px] text-muted">{j.company}</p>
                  <p className="mt-3 text-[20px] leading-6">{j.pay}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
