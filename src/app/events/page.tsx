import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import AppBanner from "@/components/AppBanner";
import EventsBrowser from "@/components/EventsBrowser";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Events — BK Connect",
  description: "Summits, expos, workshops and networking meets across Kerala for BK Club members.",
};

export default function EventsPage() {
  return (
    <main>
      <PageHero
        announcement
        title={
          <>
            Business events
            <br className="hidden sm:block" /> across Kerala
          </>
        }
        subtitle="Summits, expos, workshops and networking meets for BK Club members. Book your pass on BK Connect and keep your ticket on your phone."
      />

      <div className="container-narrow pt-14 sm:pt-[54px]">
        <EventsBrowser />

        {/* Stall CTA */}
        <section className="mt-14 grid overflow-hidden rounded-[28px] bg-teal-dark text-white md:grid-cols-[1.2fr_1fr]">
          <div className="p-7 sm:p-11">
            <span className="inline-flex rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-medium text-brand-light">
              Exhibitors &amp; sponsors
            </span>
            <h2 className="mt-5 text-[26px] leading-[34px] font-bold tracking-[-0.01em] sm:text-[30px] sm:leading-[40px]">
              Book your stall at the Indian B2B &amp; B2C Trade Expo 2026
            </h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-6 text-white/75">
              200+ brand stalls, 1 lakh sq ft of space and 7,000+ visitors at Kaloor International
              Stadium, Kochi.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://wa.me/917511188200"
                className="flex h-[50px] items-center rounded-full bg-white px-6 text-[15px] font-bold text-ink"
              >
                Book a Stall
              </a>
              <Link
                href="/#stalls"
                className="flex h-[50px] items-center rounded-full border border-white/25 px-6 text-[15px] font-bold text-white hover:bg-white/10"
              >
                Sponsorship packages
              </Link>
            </div>
          </div>
          <div className="relative min-h-[220px]">
            <Image
              src="/images/event-forum.jpg"
              alt="Expo photo"
              fill
              sizes="(min-width: 768px) 500px, 100vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 rounded-full bg-black/40 px-3 py-1 text-[12px] font-medium backdrop-blur">
              Expo photo
            </span>
          </div>
        </section>

        <div className="mt-8 pb-16 lg:pb-[50px]">
          <AppBanner />
        </div>
      </div>

      <div className="bg-white">
        <Footer />
      </div>
    </main>
  );
}
