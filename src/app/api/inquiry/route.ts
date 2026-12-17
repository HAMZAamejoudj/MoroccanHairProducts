import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { products } from "@/data/products";

export const runtime = "nodejs";
const hits = new Map<string, number[]>();
const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, " ").trim().slice(0, max) : "");
const line = (v: unknown, max: number) => str(v, max).replace(/[\r\n]+/g, " ");

/** `delivered: true` is returned only after the mail server has accepted the message. */
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local"; const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 8) return NextResponse.json({ delivered: false, error: "rate" }, { status: 429 });
  hits.set(ip, [...recent, now]); if (hits.size > 5000) hits.clear();

  let b: Record<string, unknown>;
  try { const raw = await req.text(); if (raw.length > 40_000) throw new Error(); b = JSON.parse(raw); if (!b || typeof b !== "object") throw new Error(); } catch { return NextResponse.json({ delivered: false, error: "invalid" }, { status: 400 }); }
  if (str(b.website, 100)) return NextResponse.json({ delivered: false, error: "rejected" }, { status: 422 });

  const name = line(b.name, 200), email = line(b.email, 200), country = line(b.country, 200), message = str(b.message, 5000);
  const items = (Array.isArray(b.items) ? b.items.slice(0, 60) : []).flatMap((i) => { const p = products.find((x) => x.id === i?.id); const qty = Math.round(Number(i?.qty)); return p && qty > 0 && qty <= 100000 ? [`- ${p.t.en.name} | ${line(i.size, 40)} | qty ${qty}`] : []; });
  if (!name || !country || !/^\S+@\S+\.\S+$/.test(email) || (!message && !items.length)) return NextResponse.json({ delivered: false, error: "invalid" }, { status: 400 });

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, INQUIRY_FROM, INQUIRY_TO } = process.env;
  if (!SMTP_HOST || !INQUIRY_FROM || !INQUIRY_TO) return NextResponse.json({ delivered: false, error: "not-configured" }, { status: 503 });
  const port = Number(SMTP_PORT) || 465;
  try {
    const mail = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined, connectionTimeout: 10_000, socketTimeout: 15_000 });
    const info = await mail.sendMail({ from: INQUIRY_FROM, to: INQUIRY_TO, replyTo: email, subject: `[Hair products] ${line(b.purpose, 30)} – ${name}, ${country}`.slice(0, 180),
      text: [`Purpose: ${line(b.purpose, 30)}`, `Language: ${line(b.locale, 5)}`, `Name: ${name}`, `Company: ${line(b.company, 200)}`, `Email: ${email}`, `Phone: ${line(b.phone, 200)}`, `Country: ${country}`, "", "Products:", ...(items.length ? items : ["(none selected)"]), "", "Message:", message].join("\n") });
    if (!info.accepted.length) throw new Error("not accepted");
    return NextResponse.json({ delivered: true });
  } catch (e) { console.error("inquiry delivery failed", e instanceof Error ? e.message : e); return NextResponse.json({ delivered: false, error: "delivery" }, { status: 502 }); }
}
