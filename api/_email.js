// The branded email the contact form sends to the inbox: DevGio logo, the message, then the DevGio
// signature. Written with tables and inline styles because email apps ignore most other CSS.
// The colors and fonts are the ones in the DevGio email signature.
const SITE = "https://geovany-portfolio.vercel.app";
const INK = "#172432";
const SLATE = "#586674";
const LINK = "#285CA3";
const SANS = "font-family:Inter,Arial,Helvetica,sans-serif;font-size:14px;line-height:20px";
const SERIF = "font-family:Georgia,serif";

const TEXT = {
  en: {
    topics: { business: "Project inquiry", job: "Job opportunity", other: "Portfolio message" },
    name: "Name", email: "Email", hint: "Press Reply to answer. Sent from the contact form on your website.",
    role: "Founder, DevGio | Full Stack Developer", place: "Philadelphia, PA", portfolio: "Portfolio", home: SITE,
  },
  es: {
    topics: { business: "Consulta de proyecto", job: "Oportunidad de empleo", other: "Mensaje del portafolio" },
    name: "Nombre", email: "Correo", hint: "Pulsa Responder para contestar. Enviado desde el formulario de tu página web.",
    role: "Fundador, DevGio | Desarrollador full stack", place: "Filadelfia, PA", portfolio: "Portafolio", home: `${SITE}/es`,
  },
};

const escape = (s) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (href, label) => `<a href="${href}" style="color:${LINK}">${label}</a>`;

// The phone is set in Vercel (CONTACT_PHONE), not here, because this code is public.
function phoneLine() {
  const shown = process.env.CONTACT_PHONE?.trim();
  const digits = shown?.replace(/\D/g, "") ?? "";
  if (digits.length < 10) return { html: "", text: "" };
  const tel = digits.length === 10 ? `1${digits}` : digits;
  return { html: ` | ${link(`tel:+${tel}`, escape(shown))}`, text: ` | ${shown}` };
}

// `mail` has been checked by contact.js: topic, lang, name, email and message.
export function buildEmail(mail) {
  const t = TEXT[mail.lang];
  const topic = t.topics[mail.topic];
  const phone = phoneLine();
  const name = escape(mail.name);
  const email = escape(mail.email);
  const row = (label, value) => `<tr><td style="${SANS};color:${SLATE};padding:0 16px 4px 0;vertical-align:top">${label}</td><td style="${SANS};color:${INK};padding:0 0 4px;word-break:break-word">${value}</td></tr>`;

  const html = `<!DOCTYPE html>
<html lang="${mail.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#E7EAEE">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#E7EAEE"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-top:4px solid ${INK}">
<tr><td style="padding:28px 28px 20px"><img src="${SITE}/devgio-email-logo.png" width="131" height="39" alt="DevGio" style="display:block;border:0"></td></tr>
<tr><td style="padding:0 28px 16px"><h1 style="margin:0;${SERIF};font-weight:400;font-size:24px;line-height:30px;color:${INK}">${topic}</h1></td></tr>
<tr><td style="padding:0 28px 20px"><table role="presentation" cellpadding="0" cellspacing="0">${row(t.name, name)}${row(t.email, link(`mailto:${email}`, email))}</table></td></tr>
<tr><td style="padding:20px 28px 24px;border-top:1px solid #CDD2DA;font-family:Inter,Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:${INK};word-break:break-word">${escape(mail.message).replace(/\r?\n/g, "<br>")}</td></tr>
<tr><td style="padding:0 28px 24px;${SANS};color:${SLATE}">${t.hint}</td></tr>
<tr><td style="padding:22px 28px 26px;border-top:1px solid #CDD2DA;background:#F4F5F1;${SANS};color:${SLATE}">
<span style="${SERIF};font-size:18px;line-height:24px;color:${INK}">Geovany Cardoza Vélez</span><br>
${t.role}<br>
${t.place}${phone.html}<br>
${link("mailto:devgio2026@gmail.com", "devgio2026@gmail.com")} | ${link(t.home, t.portfolio)} | ${link("https://github.com/Geovany87", "GitHub")} | ${link("https://www.linkedin.com/in/geovany-cardoza-b4b251317", "LinkedIn")} | ${link("https://www.facebook.com/devgio.web", "Facebook")}
</td></tr>
</table></td></tr></table>
</body></html>`;

  const text = `${mail.message}\n\n${mail.name}\n${mail.email}\n\n-- \nGeovany Cardoza Vélez\n${t.role}\n${t.place}${phone.text}\ndevgio2026@gmail.com | ${t.home}`;
  return { subject: `${topic}: ${mail.name}`, html, text };
}
