import Link from "next/link";
import Image from "next/image";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./icons";

const COMPANY = [
  { label: "Home", href: "/" },
  { label: "Event", href: "/events" },
  { label: "Membership", href: "/membership" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
const LEGAL = ["Terms of Use", "Privacy Policy", "Refund Policy"];
const SOCIAL = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "Facebook", Icon: FacebookIcon },
  { label: "YouTube", Icon: YoutubeIcon },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden pt-16 lg:pt-20">
      <div className="container-narrow">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[318px_1fr_227px_227px] lg:gap-0">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex size-[46px] items-center justify-center rounded-full bg-white">
                <Image src="/images/bk-logo.png" alt="BK Club logo" width={36} height={36} />
              </span>
              <span className="flex flex-col">
                <span className="text-[22px] leading-[27px] font-bold">BK Connect</span>
                <span className="text-[11px] leading-[14px] text-muted">by Business Kerala</span>
              </span>
            </Link>
            <p className="mt-[18px] max-w-[318px] text-[14px] leading-6 text-muted">
              BK Club — Build Business Together. Powered by Business Kerala.
            </p>
            <ul className="mt-[22px] flex gap-2.5">
              {SOCIAL.map(({ label, Icon }) => (
                <li key={label}>
                  <a
                    href="#"
                    aria-label={label}
                    className="flex size-[42px] items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:bg-ink hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:block" />

          <nav aria-label="Company">
            <h4 className="text-[15px] leading-[19px] font-bold">Company</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {COMPANY.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[16px] leading-[21px] text-muted hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal">
            <h4 className="text-[15px] leading-[19px] font-bold">Legal</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {LEGAL.map((l) => (
                <li key={l}>
                  <a href="#" className="text-[16px] leading-[21px] text-muted hover:text-ink">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-[13px] leading-[17px] text-muted sm:flex-row sm:justify-between">
          <p>© 2026 BK Club. All rights reserved.</p>
          <p>Designed &amp; Developed By Business Connect</p>
        </div>

        <p
          aria-hidden
          className="mt-8 overflow-hidden text-[22vw] leading-[0.85] font-normal tracking-[-0.04em] whitespace-nowrap text-[#e7ebea] select-none lg:mt-10 lg:text-[198px]"
        >
          Build business together
        </p>
      </div>
    </footer>
  );
}
