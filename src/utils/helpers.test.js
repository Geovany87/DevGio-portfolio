import { describe, expect, it } from "vitest";
import { validateEmail } from "./helpers.js";

describe("validateEmail", () => {
  it.each(["ana@example.com", "a.b+c@sub.domain.org", "  ana@example.com  "])("accepts %s", (email) => {
    expect(validateEmail(email)).toBe(true);
  });
  it.each(["", "ana", "ana@", "ana@example", "ana@example.c", "ana @example.com", "@example.com"])("rejects %j", (email) => {
    expect(validateEmail(email)).toBe(false);
  });
});
