"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Clock, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { DISTRICTS } from "@/lib/data";

type EventItem = {
  title: string;
  month: string;
  day: string;
  type: string;
  time: string;
  venue: string;
  district: string;
  price: string;
  going: string;
  image: string;
};

const EVENTS: EventItem[] = [
  { title: "Indian B2B & B2C Trade Expo 2026", month: "Dec", day: "18", type: "Expo", time: "18–20 Dec · 11 AM–8 PM", venue: "Kaloor International Stadium, Kochi", district: "Ernakulam", price: "Free entry", going: "7,000+ going", image: "/images/event-forum.jpg" },
  { title: "Digital Marketing for Small Businesses", month: "Jan", day: "09", type: "Workshop", time: "Sat · 2:00 PM · 2 hours", venue: "BK Club Hall, Kozhikode", district: "Kozhikode", price: "₹500 off for members", going: "86 going", image: "/images/event-trade-expo.jpg" },
  { title: "BK Connect Business Summit", month: "Jan", day: "16", type: "Summit", time: "Fri · 8:00 AM", venue: "Venue TBA, Kochi", district: "Ernakulam", price: "Free", going: "120+ going", image: "/images/event-church.jpg" },
  { title: "Exporters Networking Breakfast", month: "Jan", day: "24", type: "Networking", time: "Sat · 7:30 AM", venue: "Venue TBA, Kochi", district: "Ernakulam", price: "₹499", going: "64 going", image: "/images/event-mobile-first.jpg" },
  { title: "EdTech Summit: Rethinking the context of EdTech", month: "Feb", day: "06", type: "Summit", time: "Fri · 10:00 AM", venue: "Venue TBA, Thiruvananthapuram", district: "Thiruvananthapuram", price: "From ₹999", going: "210 going", image: "/images/event-trade-expo.jpg" },
  { title: "Investor & Business Connect Evening", month: "Feb", day: "14", type: "Investor meet", time: "Sat · 5:00 PM", venue: "Venue TBA, Kochi", district: "Ernakulam", price: "By approval", going: "40 going", image: "/images/event-forum.jpg" },
  { title: "GST & Export Compliance Clinic", month: "Feb", day: "21", type: "Workshop", time: "Sat · 10:00 AM", venue: "Venue TBA, Thrissur", district: "Thrissur", price: "Free for members", going: "55 going", image: "/images/event-church.jpg" },
];

const TYPES = ["All", "Expo", "Summit", "Workshop", "Networking", "Investor meet"];

export default function EventsBrowser() {
  const [query, setQuery] = useState("");
  const [district, setDistrict] = useState("");
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [type, setType] = useState("All");

  const list = useMemo(() => {
    if (tab === "past") return [];
    const q = query.trim().toLowerCase();
    return EVENTS.filter(
      (e) =>
        (type === "All" || e.type === type) &&
        (!district || e.district === district) &&
        (!q || `${e.title} ${e.venue} ${e.type}`.toLowerCase().includes(q)),
    );
  }, [query, district, tab, type]);

  return (
    <section aria-labelledby="events-heading">
      {/* Filter bar */}
      <div className="flex flex-col gap-3 rounded-[24px] bg-white p-3 shadow-[0_10px_30px_rgba(4,32,46,0.05)] md:flex-row md:items-center">
        <label className="flex h-[50px] flex-1 items-center gap-3 rounded-[14px] border border-line px-4">
          <Search className="size-[18px] shrink-0 text-muted" />
          <span className="sr-only">Search events</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, venues or topics"
            className="w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
          />
        </label>
        <label className="relative flex h-[50px] items-center md:w-[208px]">
          <span className="sr-only">District</span>
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="h-full w-full appearance-none rounded-[14px] border border-line bg-white pr-10 pl-4 text-[15px] text-teal outline-none"
          >
            <option value="">All districts</option>
            {DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 size-4 text-muted" />
        </label>
        <div className="flex h-[50px] rounded-[14px] bg-mint p-1" role="tablist">
          {(["upcoming", "past"] as const).map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`flex-1 rounded-[11px] px-5 text-[14px] font-medium whitespace-nowrap md:flex-none ${
                tab === t ? "bg-teal text-white" : "text-muted"
              }`}
            >
              {t === "upcoming" ? "Upcoming" : "Past events"}
            </button>
          ))}
        </div>
      </div>

      {/* Type chips */}
      <div className="mt-6 flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            aria-pressed={type === t}
            className={`h-10 rounded-full px-4 text-[14px] font-medium ${
              type === t ? "bg-teal text-white" : "border border-line bg-white text-ink hover:bg-mint"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 flex items-end justify-between">
        <h2 id="events-heading" className="text-[28px] leading-9 tracking-[-0.01em] sm:text-[32px]">
          {tab === "upcoming" ? "Upcoming events" : "Past events"}
        </h2>
        <span className="text-[14px] text-muted">
          {list.length} event{list.length === 1 ? "" : "s"}
        </span>
      </div>

      {list.length === 0 ? (
        <p className="mt-6 rounded-[24px] bg-white p-10 text-center text-[15px] text-muted">
          No events match your filters.
        </p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((e) => (
            <li key={e.title} className="flex flex-col rounded-[22px] bg-white p-2.5">
              <div className="relative aspect-[332/180] overflow-hidden rounded-[16px]">
                <Image
                  src={e.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute top-2.5 left-2.5 flex w-[52px] flex-col items-center rounded-[12px] bg-white py-1.5 text-ink">
                  <span className="text-[11px] font-bold uppercase">{e.month}</span>
                  <span className="text-[22px] leading-6 font-bold">{e.day}</span>
                </span>
                <span className="absolute top-2.5 right-2.5 rounded-full bg-ink/60 px-3 py-1 text-[12px] font-bold text-white backdrop-blur">
                  {e.type}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-3 pt-4 pb-2">
                <h3 className="text-[17px] leading-[23px] font-medium">{e.title}</h3>
                <p className="mt-2.5 flex items-center gap-2 text-[13px] text-muted">
                  <Clock className="size-3.5 shrink-0" /> {e.time}
                </p>
                <p className="mt-1.5 flex items-center gap-2 text-[13px] text-muted">
                  <MapPin className="size-3.5 shrink-0" /> {e.venue}
                </p>
                <div className="min-h-4 flex-1" />
                <div className="flex items-center justify-between gap-3 border-t border-line pt-3.5">
                  <div>
                    <p className="text-[15px] font-bold">{e.price}</p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="flex -space-x-1.5">
                        {["RK", "SN", "AM"].map((a) => (
                          <span
                            key={a}
                            className="flex size-[18px] items-center justify-center rounded-full border border-white bg-teal text-[7px] font-bold text-white"
                          >
                            {a}
                          </span>
                        ))}
                      </span>
                      <span className="text-[12px] text-muted">{e.going}</span>
                    </div>
                  </div>
                  <Link
                    href="/#download"
                    className="flex h-10 shrink-0 items-center rounded-full bg-teal px-4 text-[14px] font-bold text-white hover:bg-[#015f69]"
                  >
                    Get passes
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
