// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App.jsx";
import { SITE_URL } from "./utils/seo.js";

vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });

afterEach(() => { cleanup(); document.head.innerHTML = ""; });

const href = (selector) => document.head.querySelector(selector).getAttribute("href");

it.each([["en", "/plans", "/plans"], ["es", "/es/plans", "/es/plans"], ["es", "/es", "/es"], ["en", "/", "/"]])(
  "points canonical and alternates at the current page (%s %s)", (lang, at, canonical) => {
    document.head.innerHTML = '<link rel="canonical" href="old"><link rel="alternate" hreflang="en" href="old"><link rel="alternate" hreflang="es" href="old">';
    render(<MemoryRouter initialEntries={[at]}><App lang={lang}><p>page</p></App></MemoryRouter>);
    expect(href('link[rel="canonical"]')).toBe(SITE_URL + canonical);
    expect(href('link[hreflang="en"]')).toBe(SITE_URL + (canonical.replace(/^\/es/, "") || "/"));
    expect(href('link[hreflang="es"]')).toMatch(/\/es(\/|$)/);
  });
