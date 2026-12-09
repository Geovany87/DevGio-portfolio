import { describe, expect, it } from "vitest";
import en from "./en.js";
import es from "./es.js";
import { localize, splitLang } from "../i18n.jsx";

// The shape of a value: objects by key, arrays by length and item shape, everything else by type.
function shape(v) {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]));
  return typeof v;
}

describe("English and Spanish content", () => {
  it("have exactly the same keys, list lengths and types", () => {
    expect(shape(es)).toEqual(shape(en));
  });

  it("have no empty strings", () => {
    const walk = (v, at) => {
      if (typeof v === "string") expect(v.trim(), at).not.toBe("");
      else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, `${at}.${k}`);
    };
    walk(en, "en");
    walk(es, "es");
  });
});

describe("language paths", () => {
  it.each([["/", "/es"], ["/portfolio", "/es/portfolio"], ["/portfolio/maris", "/es/portfolio/maris"]])("%s <-> %s", (base, spanish) => {
    expect(localize(base, "en")).toBe(base);
    expect(localize(base, "es")).toBe(spanish);
    expect(splitLang(spanish)).toEqual({ lang: "es", path: base });
    expect(splitLang(base)).toEqual({ lang: "en", path: base });
  });

  it("does not treat paths that only start with 'es' as Spanish", () => {
    expect(splitLang("/escape").lang).toBe("en");
  });
});
