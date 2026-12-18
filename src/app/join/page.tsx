import type { Metadata } from "next";
import { Crown, LayoutGrid, Star, Users } from "lucide-react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JoinForm from "@/components/JoinForm";

export const metadata: Metadata = {
  title: "Join as a Member — BK Connect",
  description: "Apply to join BK Club, Kerala’s business community, in under two minutes.",
};

const PERKS = [
  { Icon: Users, title: "Expand your network", text: "Meet professionals and business owners across industries" },
  { Icon: Star, title: "Exclusive events", text: "Expos, meets and member-only networking programmes" },
  { Icon: LayoutGrid, title: "Discounts & branding", text: "Member deals, promotions and more visibility" },
  { Icon: Crown, title: "Free expo participation", text: "Premium members join expos, meets and stalls free" },
];

export default function JoinPage() {
  return (
    <main>
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[400px] bg-[linear-gradient(115deg,#00696f_0%,#045461_45%,#023548_100%)] sm:h-[475px]"
        />
        <div className="relative pt-0.5">
          <Header />
          <div className="mx-auto mt-10 max-w-[1290px] px-3 sm:mt-[60px] sm:px-5 xl:px-0">
            <div className="grid gap-8 rounded-[28px] bg-white p-3 shadow-[0_30px_80px_rgba(4,32,46,0.08)] sm:p-6 lg:grid-cols-[380px_1fr] lg:gap-10 lg:p-10 xl:grid-cols-[510px_1fr] xl:gap-[50px] xl:p-[68px]">
              {/* Left panel */}
              <aside className="relative overflow-hidden rounded-[24px] bg-ink-2 p-6 text-white sm:p-9 lg:self-start">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 right-0 size-[360px] rounded-full bg-brand/25 blur-[90px]"
                />
                <div className="relative">
                  <p className="kicker text-brand">Join as a member</p>
                  <h1 className="mt-4 text-[40px] leading-[1.1] tracking-[-0.02em] sm:text-[50px] sm:leading-[56px]">
                    Become part of
                    <br />
                    <span className="font-serif text-brand-light italic">BK Club</span>
                  </h1>
                  <p className="mt-5 text-[15px] leading-[26px] text-white/75 sm:text-[16px]">
                    Kerala’s business community, in one app. Apply in under two minutes; our team
                    reviews every application to keep the community trusted.
                  </p>
                  <ul className="mt-7 flex flex-col gap-3">
                    {PERKS.map(({ Icon, title, text }) => (
                      <li
                        key={title}
                        className="flex items-start gap-3.5 rounded-[14px] border border-white/10 bg-white/5 p-3.5"
                      >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand/15 text-brand-light">
                          <Icon className="size-[17px]" strokeWidth={1.75} />
                        </span>
                        <span>
                          <span className="block text-[15px] font-medium">{title}</span>
                          <span className="mt-0.5 block text-[12.5px] leading-[18px] text-white/55">
                            {text}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6">
                    <span className="flex -space-x-2">
                      {["RK", "SN", "AM"].map((a, i) => (
                        <span
                          key={a}
                          className={`flex size-8 items-center justify-center rounded-full border-2 border-ink-2 text-[10px] font-bold ${
                            i === 0 ? "bg-teal text-white" : "bg-brand text-ink"
                          }`}
                        >
                          {a}
                        </span>
                      ))}
                    </span>
                    <span className="text-[14px] text-white/75">
                      Members across <b className="text-white">all 14 districts</b> of Kerala
                    </span>
                  </div>
                </div>
              </aside>

              {/* Form */}
              <div className="px-2 pb-4 sm:px-0 lg:pt-2 lg:pb-0">
                <JoinForm />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-16 bg-white">
        <Footer />
      </div>
    </main>
  );
}
