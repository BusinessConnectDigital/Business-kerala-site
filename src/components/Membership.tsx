import { Gem, Users } from "lucide-react";
import { CheckDot } from "./ui";

const PREMIUM = [
  "Promote your brand to members",
  "Unlimited branding opportunities",
  "Free participation in expos, meets and stalls",
  "Expand your business network",
  "Accelerate your business growth",
  "Exclusive events and meaningful connections",
  "Discounts and branding benefits",
];

const DIGITAL = [
  "Access to the BK Club community",
  "Access to business events",
  "Two-year digital membership",
];

export default function Membership() {
  return (
    <section id="membership" className="py-16 lg:pt-[81px] lg:pb-[82px]">
      <div className="container-narrow">
        <div className="mx-auto max-w-[600px] text-center">
          <span className="inline-flex h-[30px] items-center rounded-full border border-line bg-white px-[13px] text-[12px] font-bold text-teal">
            Membership
          </span>
          <h2 className="mt-3.5 text-[36px] leading-[1.15] tracking-[-0.02em] sm:text-[44px] lg:text-[52px] lg:leading-[60px]">
            Choose how you join
          </h2>
          <p className="mt-5 text-[16px] leading-[25px] text-muted">
            Two plans, both valid for 2 years. Plans open once your application is approved.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-[60px] lg:grid-cols-2">
          {/* Premium */}
          <article className="flex flex-col rounded-[28px] bg-ink-2 p-6 text-white sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1 pr-4 pl-[7px] text-[13px]">
                <span className="rounded-full bg-brand px-2.5 py-[5px] text-[12px] leading-[14px] font-bold text-ink">
                  Premium
                </span>
                Best value · Save ₹3,000
              </span>
              <Gem className="mt-1 size-[26px] shrink-0 text-brand" strokeWidth={1.75} />
            </div>
            <h3 className="mt-[22px] text-[28px] leading-[39px] font-medium sm:text-[30px]">
              Premium Club Membership
            </h3>
            <p className="mt-2 max-w-[446px] text-[15px] leading-5 text-white/60">
              A complete networking and branding experience to elevate your business.
            </p>
            <div className="mt-5 flex flex-wrap items-end gap-x-2.5 gap-y-1">
              <span className="text-[56px] leading-[72px] font-medium tracking-[-0.03em] sm:text-[64px]">
                ₹4,999
              </span>
              <span className="mb-3 text-[14px] text-white/80">+ GST · 2 years</span>
              <span className="mb-3 text-[14px] text-white/40 line-through">₹7,999 + GST</span>
            </div>
            <ul className="mt-6 mb-7 flex flex-col gap-3 border-t border-white/10 pt-6">
              {PREMIUM.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[15px] leading-[19px] text-white/90">
                  <CheckDot tone="dark-mint" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href="#download"
              className="mt-auto flex h-[54px] items-center justify-center rounded-full bg-white text-[16px] font-bold text-ink transition-colors hover:bg-white/90"
            >
              Get Premium
            </a>
          </article>

          {/* Digital */}
          <article className="flex flex-col rounded-[28px] bg-white p-6 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-line py-[5px] pr-3.5 pl-[7px] text-[13px]">
                <span className="rounded-full bg-teal px-2.5 py-[5px] text-[12px] leading-[14px] font-bold text-white">
                  Digital
                </span>
                Community &amp; events
              </span>
              <Users className="mt-1 size-[26px] shrink-0 text-teal" strokeWidth={1.75} />
            </div>
            <h3 className="mt-[22px] text-[28px] leading-[39px] font-medium sm:text-[30px]">
              Digital Access Membership
            </h3>
            <p className="mt-2 max-w-[427px] text-[15px] leading-5 text-muted">
              Stay connected with the BK Club community and access business events.
            </p>
            <div className="mt-5 flex flex-wrap items-end gap-x-2.5">
              <span className="text-[56px] leading-[72px] font-medium tracking-[-0.03em] sm:text-[64px]">
                ₹1,999
              </span>
              <span className="mb-3 text-[14px] text-muted">+ GST · 2 years</span>
            </div>
            <ul className="mt-6 mb-7 flex flex-col gap-3 border-t border-line pt-6">
              {DIGITAL.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-[15px] leading-[19px]">
                  <CheckDot />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href="#download"
              className="mt-auto flex h-[54px] items-center justify-center rounded-full bg-teal text-[16px] font-bold text-white transition-colors hover:bg-[#015f69]"
            >
              Get Digital Access
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
