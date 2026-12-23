import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { profile } from "../utils/data.js";
import { validateEmail } from "../utils/helpers.js";
import { useLang, useT } from "../i18n.jsx";
import PageHead from "../components/PageHead.jsx";

const empty = { name: "", email: "", message: "" };
const topics = ["business", "job", "other"];

function check(field, value, e) {
  const v = value.trim();
  if (field === "name" && !v) return e.name;
  if (field === "email" && !v) return e.email;
  if (field === "email" && !validateEmail(v)) return e.emailFormat;
  if (field === "message" && !v) return e.message;
  return "";
}

// The boot camp's contact form: name, email and message, each required, with an email format check,
// plus what the message is about. Links from the home page preselect the topic (?topic=job).
// With an email key set in Vercel, the form sends the message itself through /api/contact. Without one, or
// if that fails, it opens the visitor's email app with the message written. Nothing is stored on this site.
// Visitors without an email app can copy the message and send it from wherever they read their email.
export default function Contact({ direct = __CONTACT_DIRECT__ }) {
  const t = useT().contact;
  const lang = useLang();
  const [params] = useSearchParams();
  const [topic, setTopic] = useState("business");
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState(empty);
  // "" | "sending" | "delivered" | "sent" (email app opened) | "failed" (could not send, email app opened)
  const [status, setStatus] = useState("");
  const [extra, setExtra] = useState("");
  const [copied, setCopied] = useState("");

  // Read the topic after the first render, so the prerendered HTML and the browser agree.
  const asked = params.get("topic");
  useEffect(() => { if (topics.includes(asked)) setTopic(asked); }, [asked]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: check(name, value, t.errors) }));
  };
  const onBlur = (e) => setErrors((er) => ({ ...er, [e.target.name]: check(e.target.name, e.target.value, t.errors) }));

  const compose = () => ({
    subject: `${t.subject[topic]} ${form.name.trim()}`,
    body: `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`,
  });

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const next = Object.fromEntries(Object.keys(empty).map((k) => [k, check(k, form[k], t.errors)]));
    setErrors(next);
    const firstBad = Object.keys(next).find((k) => next[k]);
    if (firstBad) { document.getElementById(`c-${firstBad}`)?.focus(); return; }
    setCopied("");
    if (direct) {
      setStatus("sending");
      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic, lang, ...form, extra }),
          signal: AbortSignal.timeout(12000),
        });
        if (res.ok) { setStatus("delivered"); setForm(empty); return; }
      } catch { /* No connection or no answer: use the email app below. */ }
    }
    const { subject, body } = compose();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(direct ? "failed" : "sent");
  }

  async function onCopy() {
    const { subject, body } = compose();
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(t.copied);
    } catch {
      setCopied(t.copyFailed);
    }
  }

  const fellBack = status === "sent" || status === "failed";

  const field = (name, props = {}) => {
    const shared = {
      id: `c-${name}`, name, value: form[name], onChange, onBlur, required: true,
      "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `c-${name}-err` : undefined, ...props,
    };
    return (
      <div className={`field${errors[name] ? " has-error" : ""}`}>
        <label htmlFor={`c-${name}`}>{t[name]}</label>
        {name === "message" ? <textarea rows="6" {...shared} /> : <input {...shared} />}
        {errors[name] && <p className="error" id={`c-${name}-err`} role="alert">{errors[name]}</p>}
      </div>
    );
  };

  return (
    <>
      <PageHead title={t.title} lead={topic === "job" ? t.leadJob : t.lead}>
        <p className="direct">{t.direct} <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      </PageHead>
      <div className="wrap page contact">

      {/* Before the script loads, or without it, the browser hands the fields to the visitor's email app. Without
          this, it would put the name, email and message in the page address. */}
      <form className="form" action={`mailto:${profile.email}`} method="post" encType="text/plain" onSubmit={onSubmit} noValidate>
        <fieldset className="topics">
          <legend>{t.topicLegend}</legend>
          {topics.map((k) => (
            <label key={k} className="topic">
              <input type="radio" name="topic" value={k} checked={topic === k} onChange={() => setTopic(k)} />
              <span>{t.topics[k]}</span>
            </label>
          ))}
        </fieldset>
        {field("name", { autoComplete: "name" })}
        {field("email", { type: "email", autoComplete: "email", inputMode: "email" })}
        {field("message")}
        {direct && (
          <>
            <div className="form-trap" aria-hidden="true">
              <label htmlFor="c-extra">Leave this empty</label>
              <input id="c-extra" name="extra" tabIndex={-1} autoComplete="off" value={extra} onChange={(e) => setExtra(e.target.value)} />
            </div>
            <p className="form-note">{t.privacy}</p>
          </>
        )}
        <button className="btn" type="submit" aria-disabled={status === "sending" || undefined}>{direct ? t.sendDirect : t.send}</button>
        <p className="form-status" role="status">
          {status === "sending" && t.sending}
          {status === "delivered" && t.delivered}
          {fellBack && `${t[status]} ${profile.email}.`} {copied}
        </p>
        {fellBack && <button className="btn btn-quiet" type="button" onClick={onCopy}>{t.copy}</button>}
      </form>
      </div>
    </>
  );
}
