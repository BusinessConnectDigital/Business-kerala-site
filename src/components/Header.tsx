"use client";

import Image from "next/image";
import { Apple, Menu, Play, X } from "lucide-react";
import { useState } from "react";

const NAV = [
  { label: "Home", href: "#top" },
  { label: "Events", href: "#events" },
  { label: "Membership", href: "#membership" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const glass =
  "border border-white/15 bg-white/10 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.12)]";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="container-page relative z-30 mt-6 md:mt-9">
      <div className="flex h-[52px] items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#top"
          className={`flex h-[52px] items-center gap-2.5 rounded-full pr-4 pl-[10px] ${glass}`}
        >
          <span className="flex size-[42px] items-center justify-center rounded-full bg-white">
            <Image src="/images/bk-logo.png" alt="BK Club logo" width={36} height={36} />
          </span>
          <span className="text-[17px] font-bold text-white">BK Connect</span>
        </a>

        {/* Desktop nav */}
        <nav
          aria-label="Main"
          className={`hidden h-[52px] items-center rounded-full p-1.5 lg:flex ${glass}`}
        >
          <ul className="flex items-center gap-1">
            {NAV.map((item, i) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={
                    i === 0
                      ? "flex h-10 items-center rounded-full bg-white px-4 text-[14px] font-medium text-ink"
                      : "flex h-10 items-center rounded-full px-4 text-[14px] font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                  }
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* App buttons */}
        <div className="flex items-center gap-2">
          <div
            className={`hidden h-[52px] items-center gap-1.5 rounded-full p-1.5 sm:flex ${glass}`}
          >
            <a
              href="#download"
              aria-label="Download on the App Store"
              className="flex size-10 items-center justify-center rounded-full bg-white text-ink"
            >
              <Apple className="size-[18px]" />
            </a>
            <a
              href="#download"
              aria-label="Get it on Google Play"
              className="flex size-10 items-center justify-center rounded-full bg-white text-ink"
            >
              <Play className="size-4" />
            </a>
            <a
              href="#download"
              className="flex h-10 items-center rounded-full bg-brand px-3.5 text-[14px] font-bold text-ink"
            >
              Get the app
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`flex size-[52px] items-center justify-center rounded-full text-white lg:hidden ${glass}`}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="absolute inset-x-5 top-[64px] rounded-3xl bg-white p-3 shadow-2xl md:inset-x-8 lg:hidden">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-[16px] font-medium text-ink hover:bg-surface"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#download"
            onClick={() => setOpen(false)}
            className="mt-2 flex h-12 items-center justify-center rounded-full bg-brand text-[15px] font-bold text-ink sm:hidden"
          >
            Get the app
          </a>
        </div>
      )}
    </header>
  );
}
