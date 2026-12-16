import { NextResponse } from "next/server";

/**
 * Server-side proxy to the BK backend so the API key never reaches the browser.
 * Only the endpoints the join form needs are allowed through.
 */
const ALLOWED = new Set(["auth/request-otp", "auth/verify-otp", "auth/register"]);

export async function POST(req: Request, ctx: RouteContext<"/api/bk/[...path]">) {
  const { path } = await ctx.params;
  const endpoint = path.join("/");
  if (!ALLOWED.has(endpoint)) {
    return NextResponse.json({ status: false, message: "Not found" }, { status: 404 });
  }

  const base = process.env.BK_API_URL;
  const key = process.env.BK_API_KEY;
  if (!base || !key) {
    return NextResponse.json(
      { status: false, message: "Registration is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "x-api-key": key,
  };
  const auth = req.headers.get("authorization");
  if (auth) headers.Authorization = auth;

  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/${endpoint}`, {
      method: "POST",
      headers,
      body: await req.text(),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({ message: "Unexpected server response" }));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { status: false, message: "Could not reach the server. Please try again." },
      { status: 502 },
    );
  }
}
