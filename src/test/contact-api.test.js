import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../../api/contact.js";

const good = { topic: "business", name: "Ana", email: "ana@example.com", message: "I need a site.", extra: "" };
let ip = 0;
const send = (body = good, headers = {}) => POST(new Request("https://site.test/api/contact", {
  method: "POST",
  headers: { host: "site.test", origin: "https://site.test", "content-type": "application/json", "x-real-ip": `ip${ip}`, ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body),
}));

describe("POST /api/contact", () => {
  let out;
  beforeEach(() => {
    ip += 1;
    vi.stubEnv("RESEND_API_KEY", "test-key");
    out = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", out);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  it("emails the message, with the visitor as the reply address", async () => {
    expect((await send()).status).toBe(200);
    const [url, init] = out.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(JSON.parse(init.body)).toMatchObject({
      from: "DevGio website <onboarding@resend.dev>", to: ["devgio2026@gmail.com"], reply_to: "ana@example.com",
      subject: "Project inquiry: Ana", text: expect.stringMatching(/^I need a site\.\n\nAna\nana@example\.com\n/),
    });
  });

  it("carries the DevGio logo and signature, in the language of the page", async () => {
    await send();
    await send({ ...good, lang: "es" });
    const [en, es] = out.mock.calls.map((c) => JSON.parse(c[1].body));
    for (const m of [en, es]) {
      expect(m.html).toContain('src="https://geovany-portfolio.vercel.app/devgio-email-logo.png"');
      expect(m.html).toContain("Geovany Cardoza Vélez");
      expect(m.text).toContain("Geovany Cardoza Vélez");
    }
    expect(en.html).toContain("Founder, DevGio");
    expect(es.html).toContain("Fundador, DevGio");
    expect(es.subject).toBe("Consulta de proyecto: Ana");
  });

  it("adds the phone to the signature only when it is set", async () => {
    await send();
    vi.stubEnv("CONTACT_PHONE", "(555) 010-0199");
    await send();
    const [without, withPhone] = out.mock.calls.map((c) => JSON.parse(c[1].body));
    expect(without.html).not.toContain("tel:");
    expect(withPhone.html).toMatch(/Philadelphia, PA \| <a href="tel:\+15550100199"[^>]*>\(555\) 010-0199<\/a>/);
    expect(withPhone.text).toContain("Philadelphia, PA | (555) 010-0199");
  });

  it("shows code in a message as plain text", async () => {
    await send({ ...good, name: "<b>Ana</b>", message: 'Hi\n<img src=x onerror="alert(1)">' });
    const { html } = JSON.parse(out.mock.calls[0][1].body);
    expect(html).not.toMatch(/<b>|<img src=x/);
    expect(html).toContain("Hi<br>&#60;img src=x");
  });

  it("says so when no key is set", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await send()).status).toBe(503);
    expect(out).not.toHaveBeenCalled();
  });

  it.each([
    ["another site", good, { origin: "https://evil.test" }, 403],
    ["no origin", good, { origin: "" }, 403],
    ["a plain form post", good, { "content-type": "text/plain" }, 415],
    ["broken JSON", "{", {}, 400],
    ["null", "null", {}, 400],
    ["a filled trap field", { ...good, extra: "x" }, {}, 400],
    ["an unknown topic", { ...good, topic: "constructor" }, {}, 400],
    ["an empty message", { ...good, message: "  " }, {}, 400],
    ["a bad email", { ...good, email: "ana@example" }, {}, 400],
    ["two emails", { ...good, email: "a@b.com,c@d.com" }, {}, 400],
    ["a message that is too long", { ...good, message: "x".repeat(5001) }, {}, 400],
    ["a huge body", { ...good, message: "x".repeat(20_001) }, {}, 413],
  ])("refuses %s", async (_, body, headers, status) => {
    expect((await send(body, headers)).status).toBe(status);
    expect(out).not.toHaveBeenCalled();
  });

  it("keeps line breaks out of the subject", async () => {
    await send({ ...good, name: "Ana\r\nBcc: x@y.com" });
    expect(JSON.parse(out.mock.calls[0][1].body).subject).toBe("Project inquiry: Ana Bcc: x@y.com");
  });

  it("stops the sixth message in ten minutes", async () => {
    for (let i = 0; i < 5; i += 1) expect((await send()).status).toBe(200);
    expect((await send()).status).toBe(429);
  });

  it("reports a failure without logging the message", async () => {
    out.mockResolvedValueOnce(new Response("{}", { status: 429 }));
    expect((await send()).status).toBe(502);
    out.mockRejectedValueOnce(new Error("Ana"));
    expect((await send()).status).toBe(502);
    expect(JSON.stringify(console.error.mock.calls)).not.toContain("Ana");
  });
});
