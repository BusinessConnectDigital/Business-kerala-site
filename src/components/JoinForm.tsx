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
  Laptop,
  Loader2,
  User,
} from "lucide-react";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { BUSINESS_CATEGORIES, DISTRICTS } from "@/lib/data";

type MemberType = "normal_member" | "professional" | "freelancer" | "business_owner";

const CATEGORIES: { value: MemberType; title: string; text: string; Icon: typeof User }[] = [
  { value: "normal_member", title: "Business Aspirant", text: "For individuals joining the BK Club community.", Icon: User },
  { value: "professional", title: "Professional", text: "For working professionals and employees.", Icon: Briefcase },
  { value: "freelancer", title: "Freelancer", text: "For independent professionals and service providers.", Icon: Laptop },
  { value: "business_owner", title: "Business Owner", text: "For entrepreneurs and business owners.", Icon: Building2 },
];

const EMPTY = {
  full_name: "",
  mobile_number: "",
  email_address: "",
  date_of_birth: "",
  location: "",
  business_name: "",
  designation: "",
  business_category: "",
};

type Fields = typeof EMPTY;
type ApiResult = { status?: number | boolean; message?: string; data?: Record<string, unknown> };

async function call(path: string, body: unknown, token?: string): Promise<ApiResult> {
  const res = await fetch(`/api/bk/${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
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
  const [step, setStep] = useState<"details" | "otp" | "done">("details");
  const [otp, setOtp] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Session token from a verified OTP. Kept so a rejected registration can be
  // corrected and re-submitted without asking for a new OTP.
  const [token, setToken] = useState<string | null>(null);

  const isOwner = type === "business_owner";
  const set = (k: keyof Fields) => (v: string) => {
    // The token is tied to the verified number, so a new number needs a new OTP.
    if (k === "mobile_number") setToken(null);
    setF((p) => ({ ...p, [k]: v }));
  };

  useEffect(() => {
    if (step !== "done") return;
    document.getElementById("join-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    const t = setTimeout(() => router.push("/"), 2500);
    return () => clearTimeout(t);
  }, [step, router]);

  async function sendOtp() {
    const r = await call("auth/request-otp", { phone: f.mobile_number });
    // The backend only returns the OTP in development / test mode.
    const devOtp = r.data?.otp;
    setOtp(typeof devOtp === "string" ? devOtp : "");
    setStep("otp");
  }

  async function register() {
    let auth = token;
    if (!auth) {
      const verified = await call("auth/verify-otp", { phone: f.mobile_number, otp });
      const t = verified.data?.token;
      if (typeof t !== "string") throw new Error("Verification failed. Please try again.");
      auth = t;
      setToken(t);
    }

    const body: Record<string, string> = {
      member_type: type,
      full_name: f.full_name.trim(),
      mobile_number: f.mobile_number,
      email_address: f.email_address.trim(),
      location: f.location,
      district: f.location,
    };
    if (f.date_of_birth) body.date_of_birth = f.date_of_birth;
    if (isOwner) {
      body.business_name = f.business_name.trim();
      body.designation = f.designation.trim();
      body.business_category = f.business_category;
    }
    try {
      await call("auth/register", body, auth);
    } catch (err) {
      // The number is verified; unlock the fields so the user can fix the details.
      setStep("details");
      throw err;
    }
    setStep("done");
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^\d{10}$/.test(f.mobile_number)) {
      setError("Enter a valid 10 digit mobile number.");
      return;
    }
    setBusy(true);
    try {
      if (step === "details" && !token) await sendOtp();
      else await register();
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
          application and notify you once it is approved. Taking you back to the home page…
        </p>
        <Link href="/" className="mt-6 text-[14px] font-bold text-teal underline underline-offset-2">
          Go to home now
        </Link>
      </div>
    );
  }

  const locked = step === "otp";

  return (
    <form onSubmit={onSubmit} noValidate={false}>
      <h2 className="text-[32px] leading-10 tracking-[-0.02em] text-teal-dark sm:text-[40px] sm:leading-[48px]">
        Create your <span className="text-teal">account</span>
      </h2>
      <p className="mt-1.5 text-[15px] text-muted">Tell members who you are and what your business does.</p>

      <fieldset disabled={locked} className="mt-7">
        <legend className="mb-2 text-[14px] font-medium">Member category</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {CATEGORIES.map(({ value, title, text, Icon }) => {
            const active = type === value;
            return (
              <label
                key={value}
                className={`flex cursor-pointer items-center gap-3 rounded-[16px] border p-3 transition-colors ${
                  active ? "border-teal bg-mint/70" : "border-line bg-white hover:border-teal/40"
                }`}
              >
                <input
                  type="radio"
                  name="member_type"
                  value={value}
                  checked={active}
                  onChange={() => setType(value)}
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

      <fieldset disabled={locked} className="mt-6 grid gap-x-3 gap-y-5 sm:grid-cols-2">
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
      </fieldset>

      {locked && (
        <div className="mt-6 rounded-[16px] border border-teal/30 bg-mint/60 p-4">
          <Field label={`Enter the 6 digit OTP sent to +91 ${f.mobile_number}`}>
            <input
              required
              autoFocus
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="\d{6}"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              placeholder="••••••"
              className={`${inputCls} tracking-[0.4em]`}
            />
          </Field>
          <button
            type="button"
            onClick={() => {
              setStep("details");
              setOtp("");
              setError("");
            }}
            className="mt-2 text-[13px] font-bold text-teal underline underline-offset-2"
          >
            Edit details
          </button>
        </div>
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
            {locked ? "Verify & submit" : "Continue"}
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
