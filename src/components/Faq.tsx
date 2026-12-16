"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { ArrowButton, SectionHeading } from "./ui";

const FAQS = [
  {
    q: "How much is the visitor pass for the Trade Expo?",
    a: "Registration is mandatory: ₹200 + 18% GST, so ₹236 per person, paid securely online. The pass covers entry for one person on 18, 19 and 20 December (11 AM to 8 PM) at Kaloor Stadium, Kochi, with access to the networking event, exhibition and sponsor stalls and live brand presentations.",
  },
  {
    q: "Is the BK Connect app free to download?",
    a: "Yes. BK Connect is free on Google Play and the App Store. You can browse events, the business directory and community posts for free; membership plans unlock the full member benefits.",
  },
  {
    q: "Who can join BK Club?",
    a: "Business owners, professionals, freelancers and investors from across all 14 districts of Kerala can apply to join BK Club through the app.",
  },
  {
    q: "Why does my application need approval?",
    a: "Every application is reviewed by the team so the community stays trusted and verified for everyone. Plans open once your application is approved.",
  },
  {
    q: "What’s the difference between the two memberships?",
    a: "Premium Club Membership (₹4,999 + GST) includes branding, promotion and free participation in expos, meets and stalls. Digital Access Membership (₹1,999 + GST) gives you access to the BK Club community and business events. Both are valid for 2 years.",
  },
  {
    q: "Do I need to upload documents to register?",
    a: "Registration only needs your basic business details in the app. If the team needs anything more during approval, they will contact you directly.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="contact" className="py-16 lg:pt-[71px] lg:pb-[71px]">
      <div className="container-page grid gap-10 lg:grid-cols-[493px_667px] lg:justify-between">
        <div>
          <p className="kicker text-teal">FAQ</p>
          <SectionHeading className="mt-4 max-w-[493px]">Good questions start here.</SectionHeading>
          <p className="mt-2 max-w-[360px] text-[15px] leading-[26px] text-muted">
            Still curious? Email{" "}
            <a href="mailto:businesskeralaorg@gmail.com" className="font-bold break-all text-teal">
              businesskeralaorg@gmail.com
            </a>{" "}
            or call{" "}
            <a href="tel:+917511199201" className="whitespace-nowrap">
              +91 75111 99201
            </a>{" "}
            and we’ll point you in the right direction.
          </p>
          <ArrowButton href="mailto:businesskeralaorg@gmail.com" variant="light" className="mt-4">
            Contact the team
          </ArrowButton>
        </div>

        <div className="border-b border-line">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-t border-[#cfd6d4]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left sm:min-h-[90px]"
                  >
                    <span className="text-[18px] leading-[26px] font-medium sm:text-[20px] sm:leading-7">
                      {f.q}
                    </span>
                    <span
                      className={`flex size-[38px] shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen ? "rotate-45 border-ink bg-ink text-white" : "border-line bg-white text-ink"
                      }`}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-0 pb-6 text-[15px] leading-7 text-muted sm:pr-[27px]">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
