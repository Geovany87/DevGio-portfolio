import { useEffect, useState } from "react";
import { useLang } from "../i18n.jsx";

// Geovany's local time, e.g. "Philadelphia 11:54 AM". Written only in the browser, after the first
// render, so the prerendered HTML and the page always agree.
export default function LocalTime({ label }) {
  const lang = useLang();
  const [now, setNow] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(lang === "es" ? "es-PR" : "en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [lang]);
  return (
    <p className="local-time">
      <span className="dot" aria-hidden="true" /> {label} <time suppressHydrationWarning>{now}</time>
    </p>
  );
}
