import { validateEmail } from "../src/utils/helpers.js";

// Sends the contact form to Geovany's inbox through Resend. Nothing is stored or logged here except
// the kind of failure. The page only calls this when RESEND_API_KEY was set at build time, and falls
// back to the visitor's own email app whenever the answer is not 200.
//
// RESEND_API_KEY   a "Sending access" key, set in Vercel, never in the code.
// CONTACT_TO       optional; where messages go. With Resend's test sender it must be the address
//                  the Resend account was created with.
// CONTACT_FROM     optional; needs a domain verified in Resend.
const TOPICS = { business: "Project inquiry", job: "Job opportunity", other: "Portfolio message" };
const LIMITS = { name: 100, email: 254, message: 5000 };
const MAX_BODY = 20_000;

// Slows repeated sends from one address. Each server instance counts on its own, so this is a brake,
// not a guarantee; Resend's daily limit is the hard stop.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

function tooMany(ip, now = Date.now()) {
  for (const [key, times] of recent) if (now - times.at(-1) > WINDOW_MS) recent.delete(key);
  const times = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_PER_WINDOW) return true;
  recent.set(ip, [...times, now]);
  return false;
}

const answer = (status, error) =>
  Response.json(error ? { ok: false, error } : { ok: true }, { status, headers: { "Cache-Control": "no-store" } });

function sameSite(request) {
  try {
    return new URL(request.headers.get("origin")).host === (request.headers.get("host") ?? new URL(request.url).host);
  } catch {
    return false;
  }
}

function read(data) {
  if (!data || typeof data !== "object" || !Object.hasOwn(TOPICS, data.topic)) return null;
  const out = { topic: data.topic };
  for (const [field, max] of Object.entries(LIMITS)) {
    if (typeof data[field] !== "string") return null;
    const value = data[field].trim();
    if (!value || value.length > max) return null;
    out[field] = value;
  }
  // The name goes in the subject and the email in Reply-To, so neither may span lines.
  // eslint-disable-next-line no-control-regex
  out.name = out.name.replace(/[\u0000-\u001f\u007f]+/g, " ");
  return validateEmail(out.email) && !/[<>,;"]/.test(out.email) ? out : null;
}

export async function POST(request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return answer(503, "not_configured");
  if (!sameSite(request)) return answer(403, "forbidden");
  if (!request.headers.get("content-type")?.startsWith("application/json")) return answer(415, "invalid");

  let data;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return answer(413, "invalid");
    data = JSON.parse(text);
  } catch {
    return answer(400, "invalid");
  }
  // People never see the "extra" field; only bots fill it in.
  const mail = data?.extra ? null : read(data);
  if (!mail) return answer(400, "invalid");
  if (tooMany(request.headers.get("x-real-ip") ?? "unknown")) return answer(429, "too_many");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "DevGio website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || "devgio2026@gmail.com"],
        reply_to: mail.email,
        subject: `${TOPICS[mail.topic]} from ${mail.name}`,
        text: `${mail.message}\n\n${mail.name}\n${mail.email}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return answer(200);
    console.error("contact: Resend answered", res.status);
  } catch (err) {
    console.error("contact: could not reach Resend", err?.name);
  }
  return answer(502, "not_sent");
}
