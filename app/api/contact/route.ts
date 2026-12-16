import { NextResponse } from "next/server";
import { submitContactViaWeb3Forms } from "@/lib/contact/send-web3forms";
import { isHoneypotOnly, parseContactBody } from "@/lib/contact/validate-contact";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = parseContactBody(json);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  if (isHoneypotOnly(parsed.data)) {
    return NextResponse.json({ ok: true });
  }

  const result = await submitContactViaWeb3Forms(parsed.data);
  if (!result.ok) {
    const status = result.code === "config" ? 503 : 502;
    return NextResponse.json({ error: result.error }, { status });
  }

  return NextResponse.json({ ok: true });
}