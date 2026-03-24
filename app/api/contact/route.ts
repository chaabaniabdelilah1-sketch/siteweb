import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact";

const rateMap = new Map<string, { count: number; at: number }>();
const WINDOW_MS = 60_000;
const MAX_HITS = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const item = rateMap.get(ip);
  if (!item || now - item.at > WINDOW_MS) {
    rateMap.set(ip, { count: 1, at: now });
    return false;
  }
  item.count += 1;
  item.at = now;
  return item.count > MAX_HITS;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Trop de requêtes, réessayez plus tard." }, { status: 429 });
  }

  const payload = await req.json();
  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: "Formulaire invalide." }, { status: 400 });
  }
  if (parsed.data.website && parsed.data.website.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  // TODO: connecter un service email/CRM (Resend, Brevo, HubSpot, etc.)
  return NextResponse.json({ ok: true }, { status: 200 });
}
