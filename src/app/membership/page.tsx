import type { Metadata } from "next";
import AppBanner from "@/components/AppBanner";
import Footer from "@/components/Footer";
import { PlanCards } from "@/components/Membership";
import { PageHero } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Membership — BK Connect",
  description: "Choose the BK Club membership that fits your goals. Two plans, both valid for 2 years.",
};

export default function MembershipPage() {
  return (
    <main>
      <PageHero
        title={
          <>
            Choose the membership
            <br className="hidden sm:block" /> that fits your goals
          </>
        }
        subtitle="Two plans, both valid for 2 years. Plans open once your application is approved."
        className="pb-16 sm:pb-[88px]"
        subtitleClassName="max-w-[680px]"
      />
      <div className="container-narrow pt-12 pb-16 sm:pt-[78px] lg:pb-[78px]">
        <PlanCards />
        <div className="mx-auto mt-10 max-w-[1100px] lg:mt-[76px]">
          <AppBanner />
        </div>
      </div>
      <div className="bg-white">
        <Footer />
      </div>
    </main>
  );
}
