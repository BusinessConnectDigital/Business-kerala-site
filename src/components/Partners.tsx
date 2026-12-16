import { ArrowButton, SectionHeading } from "./ui";

const PARTNERS = [
  { role: "Presented by", name: "Business Kerala", dark: true },
  { role: "Powered by", name: "Kaps" },
  { role: "Powered by", name: "Golden Dreams" },
  { role: "Global partner", name: "Zint International" },
  { role: "Associate partner", name: "BK Club", dark: true },
  { role: "Co-powered by", name: "Payback" },
  { role: "Solar partner", name: "Mostvisiontech India" },
  { role: "B2B marketplace partner", name: "Filumart" },
];

export default function Partners() {
  return (
    <section className="py-16 lg:pt-[77px] lg:pb-[78px]">
      <div className="container-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[720px]">
            <p className="kicker text-teal">Partners</p>
            <SectionHeading className="mt-4">
              Powered by people building Kerala’s business.
            </SectionHeading>
          </div>
          <div className="max-w-[360px]">
            <p className="text-[15px] leading-[28px] text-muted">
              We’re proud to work with organisations that help businesses across India grow,
              partner and reach new markets.
            </p>
            <ArrowButton href="#contact" className="mt-5">
              Become a partner
            </ArrowButton>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {PARTNERS.map((p) => (
            <div
              key={p.name}
              className={`flex h-[150px] flex-col justify-between rounded-[4px] px-[22px] pt-5 pb-5 sm:h-[190px] ${
                p.dark ? "bg-ink text-white" : "bg-white text-ink"
              }`}
            >
              <p className={`kicker text-[10px] ${p.dark ? "text-brand-light" : "text-muted"}`}>
                {p.role}
              </p>
              <p className="text-[26px] leading-[34px] tracking-[-0.01em] lg:text-[28px]">{p.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
