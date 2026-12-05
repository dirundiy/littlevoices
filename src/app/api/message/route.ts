import { NextResponse } from "next/server";
import { composeMessage, liveAiConfigured } from "@/lib/ai";
import { hasAnyAnswer, sanitizeSelections } from "@/lib/message";
import { clientKey, rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Lets the UI show whether live AI is connected (never exposes the key). */
export async function GET() {
  return NextResponse.json({ liveAi: liveAiConfigured() });
}

/**
 * Accepts ONLY option IDs from fixed lists. Free text (like "in my own words") is
 * never sent here, and nothing is stored or logged.
 */
export async function POST(req: Request) {
  const limit = rateLimit(`msg:${clientKey(req.headers)}`, 10, 60_000);
  if (!limit.ok) {
    return NextResponse.json({ error: `Please wait ${limit.retryAfterSec} seconds and try again.` }, { status: 429 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (JSON.stringify(body).length > 2000) return NextResponse.json({ error: "Request too large." }, { status: 413 });

  const selections = sanitizeSelections((body as { selections?: unknown })?.selections);
  if (!selections) return NextResponse.json({ error: "Invalid choices." }, { status: 400 });
  if (!hasAnyAnswer(selections)) return NextResponse.json({ error: "Choose at least one thing first." }, { status: 400 });

  const result = await composeMessage(selections);
  return NextResponse.json({ ...result, selections }, { headers: { "Cache-Control": "no-store" } });
}
