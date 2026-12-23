import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Contact from "./Contact.jsx";
import { LangProvider } from "../i18n.jsx";

const renderAt = (url = "/contact", lang = "en", direct = false) =>
  render(<LangProvider value={lang}><MemoryRouter initialEntries={[url]}><Contact direct={direct} /></MemoryRouter></LangProvider>);

// Replaces window.location so the mailto: link can be read instead of opening an email app.
function captureHref() {
  const original = window.location;
  const box = { href: "" };
  delete window.location;
  window.location = { set href(v) { box.href = v; } };
  return { box, restore: () => { window.location = original; vi.restoreAllMocks(); } };
}

describe("Contact form", () => {
  it("shows a message when a required field is left empty", async () => {
    const user = userEvent.setup();
    renderAt();
    await user.click(screen.getByLabelText("Name"));
    await user.tab();
    expect(screen.getByText("Enter your name.")).toBeInTheDocument();
  });

  it("never puts the message in the page address when the script has not loaded", () => {
    const { container } = renderAt();
    const form = container.querySelector("form");
    expect(form).toHaveAttribute("method", "post");
    expect(form).toHaveAttribute("action", "mailto:devgio2026@gmail.com");
  });

  it("checks the email format", async () => {
    const user = userEvent.setup();
    renderAt();
    await user.type(screen.getByLabelText("Email address"), "ana@example");
    await user.tab();
    expect(screen.getByText("Enter an email address like name@example.com.")).toBeInTheDocument();
  });

  it("lists every problem and focuses the first one on send", async () => {
    const user = userEvent.setup();
    renderAt();
    await user.click(screen.getByRole("button", { name: "Open email to send" }));
    expect(screen.getAllByText(/^(Enter|Write)/)).toHaveLength(3);
    expect(screen.getByLabelText("Name")).toHaveFocus();
  });

  it("preselects the topic from the link and puts it in the subject", async () => {
    const user = userEvent.setup();
    const { box, restore } = captureHref();
    renderAt("/contact?topic=job");
    expect(screen.getByLabelText("A job opening")).toBeChecked();
    expect(screen.getByText(/Tell me about the role and your team/)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Name"), "Ana");
    await user.type(screen.getByLabelText("Email address"), "ana@example.com");
    await user.type(screen.getByLabelText("Message"), "We have a React role.");
    await user.click(screen.getByRole("button", { name: "Open email to send" }));
    expect(box.href).toMatch(/^mailto:devgio2026@gmail\.com\?subject=Job%20opportunity%20for%20Geovany%2C%20from%20Ana&body=We%20have%20a%20React%20role\./);
    expect(screen.getByRole("status")).toHaveTextContent("Your email app should open");
    // Without an email app, the visitor can still copy the whole message.
    await user.click(screen.getByRole("button", { name: "Copy message" }));
    expect(await navigator.clipboard.readText()).toBe("Job opportunity for Geovany, from Ana\n\nWe have a React role.\n\nAna\nana@example.com");
    expect(screen.getByRole("status")).toHaveTextContent("Message copied.");
    restore();
  });

  describe("when the site can send by itself", () => {
    async function fillAndSend(user) {
      await user.type(screen.getByLabelText("Name"), "Ana");
      await user.type(screen.getByLabelText("Email address"), "ana@example.com");
      await user.type(screen.getByLabelText("Message"), "Hello.");
      await user.click(screen.getByRole("button", { name: "Send message" }));
    }

    it("sends the message and clears the form", async () => {
      const user = userEvent.setup();
      const { box, restore } = captureHref();
      const post = vi.fn(async () => ({ ok: true }));
      vi.stubGlobal("fetch", post);
      renderAt("/contact?topic=job", "en", true);
      await fillAndSend(user);
      expect(await screen.findByText(/Message sent\./)).toBeInTheDocument();
      expect(post.mock.calls[0][0]).toBe("/api/contact");
      expect(JSON.parse(post.mock.calls[0][1].body)).toEqual({ topic: "job", lang: "en", name: "Ana", email: "ana@example.com", message: "Hello.", extra: "" });
      expect(screen.getByLabelText("Message")).toHaveValue("");
      expect(box.href).toBe("");
      vi.unstubAllGlobals();
      restore();
    });

    it.each([["the server refuses", async () => ({ ok: false })], ["there is no connection", async () => { throw new TypeError("offline"); }]])(
      "opens the email app and keeps the message when %s", async (_, reply) => {
        const user = userEvent.setup();
        const { box, restore } = captureHref();
        vi.stubGlobal("fetch", vi.fn(reply));
        renderAt("/contact", "en", true);
        await fillAndSend(user);
        expect(await screen.findByRole("button", { name: "Copy message" })).toBeInTheDocument();
        expect(screen.getByRole("status")).toHaveTextContent("could not be sent from here");
        expect(box.href).toMatch(/^mailto:/);
        expect(screen.getByLabelText("Message")).toHaveValue("Hello.");
        vi.unstubAllGlobals();
        restore();
      });
  });

  it("works in Spanish", async () => {
    const user = userEvent.setup();
    const { box, restore } = captureHref();
    renderAt("/es/contact", "es");
    await user.click(screen.getByRole("button", { name: "Abrir correo para enviar" }));
    expect(screen.getByText("Escribe tu nombre.")).toBeInTheDocument();
    await user.type(screen.getByLabelText("Nombre"), "Ana");
    await user.type(screen.getByLabelText("Correo electrónico"), "ana@example.com");
    await user.type(screen.getByLabelText("Mensaje"), "Necesito una página.");
    await user.click(screen.getByRole("button", { name: "Abrir correo para enviar" }));
    expect(box.href).toContain(encodeURIComponent("Consulta de proyecto de Ana"));
    restore();
  });
});
