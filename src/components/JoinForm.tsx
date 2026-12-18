"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  Globe,
  Laptop,
  Loader2,
  User,
} from "lucide-react";
import { useEffect, useState, type ComponentType, type FormEvent, type ReactNode, type SVGProps } from "react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from "@/components/icons";
import { BUSINESS_CATEGORIES, CREATOR_NICHES, DISTRICTS } from "@/lib/data";

type MemberType = "normal_member" | "professional" | "freelancer" | "creator" | "business_owner";

const CATEGORIES: { value: MemberType; title: string; text: string; Icon: typeof User }[] = [
  { value: "normal_member", title: "Business Aspirant", text: "For individuals joining the BK Club community.", Icon: User },
  { value: "professional", title: "Professional", text: "For working professionals and employees.", Icon: Briefcase },
  { value: "freelancer", title: "Freelancer", text: "For independent professionals and service providers.", Icon: Laptop },
  { value: "creator", title: "Creator", text: "For influencers, YouTubers and content creators.", Icon: Clapperboard },
  { value: "business_owner", title: "Business Owner", text: "For entrepreneurs and business owners.", Icon: Building2 },
];

type Social = "instagram" | "youtube" | "facebook" | "linkedin" | "twitter" | "website";

/** `base` turns a bare handle ("@name" / "name") into a profile URL; platforms without one need a link. */
const SOCIALS: {
  key: Social;
  label: string;
  placeholder: string;
  base?: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
}[] = [
  { key: "instagram", label: "Instagram", placeholder: "@handle or link", base: "https://instagram.com/", Icon: InstagramIcon },
  { key: "youtube", label: "YouTube", placeholder: "@channel or link", base: "https://youtube.com/@", Icon: YoutubeIcon },
  { key: "facebook", label: "Facebook", placeholder: "Page link", Icon: FacebookIcon },
  { key: "linkedin", label: "LinkedIn", placeholder: "Profile link", Icon: LinkedinIcon },
  { key: "twitter", label: "X (Twitter)", placeholder: "@handle or link", base: "https://x.com/", Icon: XIcon },
  { key: "website", label: "Website / other", placeholder: "Website link", Icon: Globe },
];

const EMPTY_SOCIAL: Record<Social, string> = {
  instagram: "",
  youtube: "",
  facebook: "",
  linkedin: "",
  twitter: "",
  website: "",
};

/** Returns a full https URL, or null when the value can't be one. */
function toSocialUrl(raw: string, base?: string): string | null {
  const v = raw.trim();
  if (!v) return "";
  const handle = v.replace(/^@/, "");
  // "@name", or "name" with no dot, is a handle rather than a link.
  if (base && (v.startsWith("@") || !v.includes(".")) && /^[\w.-]+$/.test(handle)) return base + handle;
  const url = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const u = new URL(url);
    return u.hostname.includes(".") ? u.toString() : null;
  } catch {
    return null;
  }
}

const EMPTY = {
  full_name: "",
  mobile_number: "",
  email_address: "",
  date_of_birth: "",
  location: "",
  business_name: "",
  designation: "",
  business_category: "",
  creator_niche: "",
};

type Fields = typeof EMPTY;
type ApiResult = { status?: number | boolean; message?: string; data?: Record<string, unknown> };

async function call(path: string, body: unknown): Promise<ApiResult> {
  const res = await fetch(`/api/bk/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json: ApiResult = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || "Something went wrong. Please try again.");
  return json;
}

const inputCls =
  "h-[50px] w-full rounded-[12px] border border-line bg-white px-4 text-[15px] text-ink outline-none transition-colors placeholder:text-[#9aa6ab] focus:border-teal";

function Field({ label, optional, children }: { label: string; optional?: boolean; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[14px] font-medium">
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(Optional)</span>}
      </span>
      {children}
    </label>
  );
}

function SelectBox({
  value,
  onChange,
  placeholder,
  options,
  required,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <span className="relative block">
      <select
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} appearance-none pr-10 ${value ? "" : "text-[#9aa6ab]"}`}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="text-ink">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
    </span>
  );
}

export default function JoinForm() {
  const router = useRouter();
  const [type, setType] = useState<MemberType>("normal_member");
  const [f, setF] = useState<Fields>(EMPTY);
  const [social, setSocial] = useState(EMPTY_SOCIAL);
  const [step, setStep] = useState<"details" | "done">("details");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const isOwner = type === "business_owner";
  const isCreator = type === "creator";
  const set = (k: keyof Fields) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  useEffect(() => {
    if (step !== "done") return;
    document.getElementById("join-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    const t = setTimeout(() => router.push("/"), 2500);
    return () => clearTimeout(t);
  }, [step, router]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^\d{10}$/.test(f.mobile_number)) {
      setError("Enter a valid 10 digit mobile number.");
      return;
    }
    if (f.date_of_birth && f.date_of_birth > new Date().toISOString().slice(0, 10)) {
      setError("Date of birth can't be in the future.");
      return;
    }

    const body: Record<string, unknown> = {
      member_type: type,
      full_name: f.full_name.trim(),
      mobile_number: f.mobile_number,
      email_address: f.email_address.trim().toLowerCase(),
      location: f.location,
      district: f.location,
    };
    if (f.date_of_birth) body.date_of_birth = f.date_of_birth;
    if (isOwner) {
      body.business_name = f.business_name.trim();
      body.designation = f.designation.trim();
      body.business_category = f.business_category;
    }
    if (isCreator) {
      const links: Partial<Record<Social, string>> = {};
      for (const { key, label, base } of SOCIALS) {
        const url = toSocialUrl(social[key], base);
        if (url === null) {
          setError(`Enter a valid ${label} link.`);
          return;
        }
        if (url) links[key] = url;
      }
      if (!Object.keys(links).length) {
        setError("Add at least one social media link.");
        return;
      }
      body.creator_niche = f.creator_niche;
      body.social_media = links;
    }

    setBusy(true);
    try {
      // Saved as a pending application; an admin approves it in the admin panel.
      await call("auth/apply", body);
      setStep("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  if (step === "done") {
    return (
      <div id="join-form" role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-mint text-brand-text">
          <CheckCircle2 className="size-8" />
        </span>
        <h2 className="mt-6 text-[28px] leading-9 tracking-[-0.01em] sm:text-[32px]">
          Application submitted!
        </h2>
        <p className="mt-3 max-w-[400px] text-[15px] leading-6 text-muted">
          Thanks for joining BK Club, {f.full_name.split(" ")[0]}. Our team will review your
          application and let you know once it is approved. Taking you back to the home page…
        </p>
        <Link href="/" className="mt-6 text-[14px] font-bold text-teal underline underline-offset-2">
          Go to home now
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <h2 className="text-[32px] leading-10 tracking-[-0.02em] text-teal-dark sm:text-[40px] sm:leading-[48px]">
        Create your <span className="text-teal">account</span>
      </h2>
      <p className="mt-1.5 text-[15px] text-muted">Tell us who you are. It takes under two minutes.</p>

      <fieldset className="mt-7">
        <legend className="mb-2 text-[14px] font-medium">Member category</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {CATEGORIES.map(({ value, title, text, Icon }, i) => {
            const active = type === value;
            // With an odd count the last card spans both columns so the grid has no gap.
            const span = CATEGORIES.length % 2 === 1 && i === CATEGORIES.length - 1 ? "sm:col-span-2" : "";
            return (
              <label
                key={value}
                className={`flex cursor-pointer items-center gap-3 rounded-[16px] border p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal/40 ${span} ${
                  active ? "border-teal bg-mint/70" : "border-line bg-white hover:border-teal/40"
                }`}
              >
                <input
                  type="radio"
                  name="member_type"
                  value={value}
                  checked={active}
                  onChange={() => {
                    setType(value);
                    setError("");
                  }}
                  className="sr-only"
                />
                <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-surface text-teal-dark">
                  <Icon className="size-[18px]" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-bold text-teal-dark">{title}</span>
                  <span className="mt-0.5 block text-[12px] leading-[16px] text-muted">{text}</span>
                </span>
                <span
                  className={`flex size-[22px] shrink-0 items-center justify-center rounded-full border ${
                    active ? "border-teal bg-teal text-white" : "border-line"
                  }`}
                >
                  {active && <Check className="size-3" strokeWidth={3} />}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6 grid gap-x-3 gap-y-5 sm:grid-cols-2">
        <Field label="Full name">
          <input
            required
            minLength={2}
            autoComplete="name"
            value={f.full_name}
            onChange={(e) => set("full_name")(e.target.value)}
            placeholder="Enter your full name"
            className={inputCls}
          />
        </Field>
        <Field label="Mobile number">
          <span className="flex h-[50px] overflow-hidden rounded-[12px] border border-line bg-white focus-within:border-teal">
            <span className="flex items-center border-r border-line bg-surface px-3.5 text-[15px] font-medium">
              +91
            </span>
            <input
              required
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              pattern="\d{10}"
              maxLength={10}
              value={f.mobile_number}
              onChange={(e) => set("mobile_number")(e.target.value.replace(/\D/g, ""))}
              placeholder="10 digit WhatsApp number"
              className="w-full min-w-0 bg-transparent px-3.5 text-[15px] outline-none placeholder:text-[#9aa6ab]"
            />
          </span>
        </Field>
        <Field label="Email address">
          <input
            required
            type="email"
            autoComplete="email"
            value={f.email_address}
            onChange={(e) => set("email_address")(e.target.value)}
            placeholder="name@company.com"
            className={inputCls}
          />
        </Field>
        <Field label="Date of birth" optional>
          <input
            type="date"
            value={f.date_of_birth}
            onChange={(e) => set("date_of_birth")(e.target.value)}
            className={`${inputCls} ${f.date_of_birth ? "" : "text-[#9aa6ab]"}`}
          />
        </Field>
        <Field label="Location">
          <SelectBox
            required
            value={f.location}
            onChange={set("location")}
            placeholder="Select your location"
            options={DISTRICTS}
          />
        </Field>
        {isOwner && (
          <>
            <Field label="Business name">
              <input
                required
                value={f.business_name}
                onChange={(e) => set("business_name")(e.target.value)}
                placeholder="eg: Malabar Spice Exports"
                className={inputCls}
              />
            </Field>
            <Field label="Job title / designation">
              <input
                required
                value={f.designation}
                onChange={(e) => set("designation")(e.target.value)}
                placeholder="eg: Founder"
                className={inputCls}
              />
            </Field>
            <Field label="Business category">
              <SelectBox
                required
                value={f.business_category}
                onChange={set("business_category")}
                placeholder="Select a category"
                options={BUSINESS_CATEGORIES}
              />
            </Field>
          </>
        )}
        {isCreator && (
          <Field label="Content category">
            <SelectBox
              required
              value={f.creator_niche}
              onChange={set("creator_niche")}
              placeholder="What do you create?"
              options={CREATOR_NICHES}
            />
          </Field>
        )}
      </fieldset>

      {isCreator && (
        <fieldset className="mt-6">
          <legend className="text-[14px] font-medium">Social media links</legend>
          <p className="mt-1 mb-3 text-[13px] text-muted">
            Add at least one. You can paste a profile link or type your @handle.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {SOCIALS.map(({ key, label, placeholder, Icon }) => (
              <label key={key} className="block">
                <span className="flex h-[50px] overflow-hidden rounded-[12px] border border-line bg-white focus-within:border-teal">
                  <span
                    title={label}
                    className="flex w-[50px] shrink-0 items-center justify-center border-r border-line bg-surface text-teal-dark"
                  >
                    <Icon className="size-[18px]" aria-hidden />
                  </span>
                  <input
                    type="text"
                    inputMode="url"
                    autoComplete="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={social[key]}
                    onChange={(e) => setSocial((p) => ({ ...p, [key]: e.target.value }))}
                    placeholder={placeholder}
                    aria-label={label}
                    className="w-full min-w-0 bg-transparent px-3.5 text-[15px] outline-none placeholder:text-[#9aa6ab]"
                  />
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {error && (
        <p role="alert" className="mt-5 rounded-[12px] bg-red-50 px-4 py-3 text-[14px] text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="mt-7 flex h-[58px] w-full items-center justify-center gap-2 rounded-full bg-teal text-[16px] font-bold text-white shadow-[0_14px_30px_rgba(1,112,123,0.3)] transition-colors hover:bg-[#015f69] disabled:opacity-70"
      >
        {busy ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <>
            Continue
            <ArrowRight className="size-[18px]" />
          </>
        )}
      </button>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[12px] text-muted">
        <span>© 2026 BK Club. All rights reserved.</span>
        <span className="flex gap-4">
          <a href="#" className="hover:text-ink">Terms of Use</a>
          <a href="#" className="hover:text-ink">Privacy Policy</a>
          <Link href="/" className="hover:text-ink">Back to home</Link>
        </span>
      </div>
    </form>
  );
}
