import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Contact from "./Contact.jsx";
import { LangProvider } from "../i18n.jsx";

const renderAt = (url = "/contact", lang = "en") =>
  render(<LangProvider value={lang}><MemoryRouter initialEntries={[url]}><Contact /></MemoryRouter></LangProvider>);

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
