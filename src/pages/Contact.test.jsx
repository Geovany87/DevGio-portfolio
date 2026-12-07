import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Contact from "./Contact.jsx";

describe("Contact form", () => {
  it("shows a message when a required field is left empty", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.click(screen.getByLabelText("Name"));
    await user.tab();
    expect(screen.getByText("Enter your name.")).toBeInTheDocument();
  });

  it("checks the email format", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.type(screen.getByLabelText("Email address"), "ana@example");
    await user.tab();
    expect(screen.getByText("Enter an email address like name@example.com.")).toBeInTheDocument();
  });

  it("lists every problem and focuses the first one on send", async () => {
    const user = userEvent.setup();
    render(<Contact />);
    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getAllByText(/^(Enter|Write)/)).toHaveLength(3);
    expect(screen.getByLabelText("Name")).toHaveFocus();
  });

  it("opens the email app with the message written when everything is valid", async () => {
    const user = userEvent.setup();
    const original = window.location;
    let href = "";
    delete window.location;
    window.location = { set href(v) { href = v; } };
    render(<Contact />);
    await user.type(screen.getByLabelText("Name"), "Ana");
    await user.type(screen.getByLabelText("Email address"), "ana@example.com");
    await user.type(screen.getByLabelText("Message"), "I need a website.");
    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(href).toMatch(/^mailto:devgio2026@gmail\.com\?subject=Portfolio%20message%20from%20Ana&body=I%20need%20a%20website\./);
    expect(screen.getByRole("status")).toHaveTextContent("Your email app opened");
    window.location = original;
    vi.restoreAllMocks();
  });
});
