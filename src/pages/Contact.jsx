import { useState } from "react";
import { profile } from "../utils/data.js";
import { validateEmail } from "../utils/helpers.js";

const empty = { name: "", email: "", message: "" };

function check(field, value) {
  const v = value.trim();
  if (field === "name" && !v) return "Enter your name.";
  if (field === "email" && !v) return "Enter your email address.";
  if (field === "email" && !validateEmail(v)) return "Enter an email address like name@example.com.";
  if (field === "message" && !v) return "Write a message.";
  return "";
}

// The boot camp's contact form: name, email and message, each required, with an email format check.
// Errors show when you leave a field empty or press Send. Sending opens your email app with the
// message written, so nothing is stored on this site.
export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState(empty);
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: check(name, value) }));
  };
  const onBlur = (e) => setErrors((er) => ({ ...er, [e.target.name]: check(e.target.name, e.target.value) }));

  function onSubmit(e) {
    e.preventDefault();
    const next = { name: check("name", form.name), email: check("email", form.email), message: check("message", form.message) };
    setErrors(next);
    const firstBad = Object.keys(next).find((k) => next[k]);
    if (firstBad) { document.getElementById(`c-${firstBad}`)?.focus(); return; }
    const subject = `Portfolio message from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = (name, label, props = {}) => (
    <div className={`field${errors[name] ? " has-error" : ""}`}>
      <label htmlFor={`c-${name}`}>{label}</label>
      {name === "message"
        ? <textarea id={`c-${name}`} name={name} rows="6" value={form[name]} onChange={onChange} onBlur={onBlur} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `c-${name}-err` : undefined} required {...props} />
        : <input id={`c-${name}`} name={name} value={form[name]} onChange={onChange} onBlur={onBlur} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `c-${name}-err` : undefined} required {...props} />}
      {errors[name] && <p className="error" id={`c-${name}-err`}>{errors[name]}</p>}
    </div>
  );

  return (
    <div className="wrap page contact">
      <header className="page-head">
        <h1>Contact</h1>
        <p className="lead">Tell me about your business and what you need. I answer within one business day.</p>
        <p className="direct">Or write to me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      </header>

      <form className="form" onSubmit={onSubmit} noValidate>
        {field("name", "Name", { autoComplete: "name" })}
        {field("email", "Email address", { type: "email", autoComplete: "email", inputMode: "email" })}
        {field("message", "Message")}
        <button className="btn" type="submit">Send message</button>
        <p className="form-status" role="status">
          {sent && `Your email app opened with the message ready to send. If it did not open, write to ${profile.email}.`}
        </p>
      </form>
    </div>
  );
}
