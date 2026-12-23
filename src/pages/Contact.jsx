import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { profile } from "../utils/data.js";
import { validateEmail } from "../utils/helpers.js";
import { useT } from "../i18n.jsx";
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
// Sending opens the visitor's email app with the message written, so nothing is stored on this site.
// Visitors without an email app can copy the message and send it from wherever they read their email.
export default function Contact() {
  const t = useT().contact;
  const [params] = useSearchParams();
  const [topic, setTopic] = useState("business");
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState(empty);
  const [sent, setSent] = useState(false);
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

  function onSubmit(e) {
    e.preventDefault();
    const next = Object.fromEntries(Object.keys(empty).map((k) => [k, check(k, form[k], t.errors)]));
    setErrors(next);
    const firstBad = Object.keys(next).find((k) => next[k]);
    if (firstBad) { document.getElementById(`c-${firstBad}`)?.focus(); return; }
    const { subject, body } = compose();
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setCopied("");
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
      <PageHead title={t.title} lead={t.lead}>
        <p className="direct">{t.direct} <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      </PageHead>
      <div className="wrap page contact">

      <form className="form" onSubmit={onSubmit} noValidate>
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
        <button className="btn" type="submit">{t.send}</button>
        <p className="form-status" role="status">
          {sent && `${t.sent} ${profile.email}.`} {copied}
        </p>
        {sent && <button className="btn btn-quiet" type="button" onClick={onCopy}>{t.copy}</button>}
      </form>
      </div>
    </>
  );
}
