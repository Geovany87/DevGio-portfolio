"use client";
import { useEffect, useState } from "react";

// Where submissions go.
// 1) Create a free form at formspree.io using devgio2026@gmail.com and paste its id below (the part after /f/).
// 2) Until then, leave it empty: the form opens the visitor's email app with everything filled in.
const FORM_ID = "";
const TO = "devgio2026@gmail.com";

const COMMON = ["Contact form", "Photo gallery", "Blog or news", "Search engine setup (SEO)", "English and Spanish versions", "Admin panel so I can edit content myself"];
const TYPES = {
  "Business or service website": ["Services and prices page", "Online booking", "Customer reviews", "Map and opening hours"],
  "Online store": ["Product catalog", "Shopping cart and checkout", "Online payments", "Order management", "Discount codes"],
  "Social network or community": ["User accounts and profiles", "Posts and comments", "Private messaging", "Moderation tools", "Notifications"],
  "Booking or appointments site": ["Calendar with available times", "Online deposits", "Email and text reminders", "Staff schedules"],
  "Personal portfolio": ["Project case studies", "Video or reel", "Downloadable resume"],
  "Landing page": ["Sign-up or lead form", "Promo or countdown", "Email list signup"],
  "Web app or dashboard": ["User accounts and roles", "Database and reports", "Payments or subscriptions", "Connections to other tools"],
  "Redesign of an existing site": ["Keep current content", "Move to new hosting", "Speed and search improvements"],
  "Something else": [],
};
const PAGES = ["One page", "2 to 5 pages", "6 to 10 pages", "More than 10 pages", "Not sure yet"];
const DOMAIN = ["I have a domain and hosting", "I have a domain only", "I have neither", "Not sure"];
const CONTENT = ["I have text, photos and a logo", "I have some of it", "I need help creating it", "Not sure"];
const DESIGN = ["I have a design or prototype", "I have examples I like", "I need a design from scratch"];
const LANGS = ["English", "Spanish", "Both"];
const BUDGET = ["Under $500", "$500 to $1,000", "$1,000 to $2,500", "$2,500 to $5,000", "More than $5,000", "Not sure yet"];
const TIME = ["As soon as possible", "Within a month", "In 2 to 3 months", "Flexible"];
const CONTACT = ["Email", "Phone call", "Text or WhatsApp"];

function Select({ name, label, options, required, onChange, value }) {
  return (
    <label className="fld">{label}
      <select name={name} required={required} defaultValue={value === undefined ? "" : undefined} value={value} onChange={onChange}>
        <option value="" disabled>Choose one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
const Input = ({ name, label, type = "text", required, hint, wide, ...r }) => (
  <label className={`fld${wide ? " wide" : ""}`}>{label}{hint && <span className="hint">{hint}</span>}
    <input name={name} type={type} required={required} {...r} />
  </label>
);

export default function RequestForm() {
  const [type, setType] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | opened | error
  const [dirty, setDirty] = useState(false);
  const extras = TYPES[type] || [];

  useEffect(() => {
    if (!dirty || status === "sent" || status === "opened") return;
    const warn = (e) => { e.preventDefault(); e.returnValue = ""; };
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty, status]);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("website")) return setStatus("sent"); // spam trap
    const data = Object.fromEntries([...fd].filter(([k]) => k !== "feature" && k !== "website"));
    data.features = fd.getAll("feature").join(", ") || "None selected";
    const name = data.name;
    const lines = Object.entries(data).map(([k, v]) => `${k}: ${v || "-"}`).join("\n");

    if (!FORM_ID) {
      location.href = `mailto:${TO}?subject=${encodeURIComponent(`Website request from ${name}`)}&body=${encodeURIComponent(lines)}`;
      return setStatus("opened");
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: `Website request from ${name}`, ...data }),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) form.reset();
    } catch { setStatus("error"); }
  }

  if (status === "sent") return (
    <div className="done">
      <h2 className="about-lead">Thanks, I got your request.</h2>
      <p>I will read it and reply within a day with questions or a first plan.</p>
    </div>
  );

  return (
    <form className="form" onSubmit={submit} onChange={() => setDirty(true)}>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <fieldset>
        <legend>About you</legend>
        <div className="grid">
          <Input name="name" label="Your name" required autoComplete="name" />
          <Input name="business" label="Business or project name" autoComplete="organization" />
          <Input name="email" label="Email" type="email" required autoComplete="email" spellCheck={false} inputMode="email" />
          <Input name="phone" label="Phone" type="tel" autoComplete="tel" />
          <Select name="contact_by" label="Best way to reach you" options={CONTACT} />
        </div>
      </fieldset>

      <fieldset>
        <legend>The website</legend>
        <div className="grid">
          <Select name="type" label="What kind of website do you need?" options={Object.keys(TYPES)} required value={type} onChange={(e) => setType(e.target.value)} />
          <Select name="pages" label="How many pages?" options={PAGES} />
          <Select name="languages" label="Languages" options={LANGS} />
          <Select name="design" label="Design" options={DESIGN} />
        </div>
      </fieldset>

      {type && (
        <fieldset>
          <legend>What should it do?</legend>
          <div className="checks">
            {[...extras, ...COMMON].map((f) => (
              <label className="check" key={f}><input type="checkbox" name="feature" value={f} />{f}</label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>Getting it live</legend>
        <div className="grid">
          <Select name="domain" label="Domain and hosting" options={DOMAIN} />
          <Select name="content" label="Text, photos and logo" options={CONTENT} />
          <Select name="budget" label="Budget" options={BUDGET} />
          <Select name="timeline" label="When do you need it?" options={TIME} />
        </div>
      </fieldset>

      <fieldset>
        <legend>Anything else</legend>
        <div className="grid">
          <Input name="examples" label="Websites you like" hint="Paste links, one per line or separated by commas" wide />
          <label className="fld wide">Describe what you have in mind
            <textarea name="details" placeholder="What does your business do, and who is the website for…" />
          </label>
        </div>
      </fieldset>

      <div className="send">
        <button className="cta" type="submit" disabled={status === "sending"}>{status === "sending" && <span className="spin" aria-hidden="true" />}Send my request</button>
        <p className={`status${status === "error" ? " err" : ""}`} role="status" aria-live="polite">
          {status === "opened" && "Your email app should open with the request ready to send."}
          {status === "error" && `That did not send. Please try again, or email ${TO}.`}
        </p>
      </div>
    </form>
  );
}