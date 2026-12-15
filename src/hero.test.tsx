import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { NAV_ITEMS, USE_CASES } from "./data/navigation";
import { parseArtistQuery } from "./lib/parseArtistQuery";

window.matchMedia ??= () => new EventTarget() as MediaQueryList;

afterEach(cleanup);

describe("parseArtistQuery", () => {
  it("tidies spaces in an artist name", () => {
    expect(parseArtistQuery("  Daft   Punk ")).toEqual({ ok: true, label: "Daft Punk" });
  });
  it.each(["https://open.spotify.com/artist/4tZwfgrHOc3mvqYlEYSvVi?si=x", "open.spotify.com/artist/4tZw", "spotify:artist:4tZw"])(
    "accepts the Spotify link %s",
    (link) => expect(parseArtistQuery(link).ok).toBe(true),
  );
  it.each(["", "   ", "https://example.com/artist", "https://evil.com/open.spotify.com/artist/1"])(
    "rejects %j",
    (value) => expect(parseArtistQuery(value).ok).toBe(false),
  );
  it.each(["will.i.am", "AC/DC", "R.E.M.", "Sigur Rós", "P!nk"])("does not mistake %s for a link", (name) => {
    expect(parseArtistQuery(name)).toEqual({ ok: true, label: name });
  });
});

describe("hero", () => {
  it("explains an empty search, and clears the message once fixed", async () => {
    const user = userEvent.setup();
    render(<App />);
    const input = screen.getByRole("textbox", { name: "Artist name or Spotify link" });
    await user.click(screen.getByRole("button", { name: "Find my royalties" }));
    expect(screen.getByRole("alert").textContent).toMatch(/enter an artist name/i);
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    await user.type(input, "Daft Punk");
    expect(screen.queryByRole("alert")).toBeNull();
  });

  it("runs the scan and says plainly that it is a demo", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByRole("textbox"), "Daft Punk{Enter}");
    expect(screen.getByRole("button", { name: "Scanning…" })).toBeTruthy();
    const message = await screen.findByText(/this is a design demo/i, {}, { timeout: 6000 });
    expect(message.textContent).toContain("Daft Punk");
  }, 10000);

  it("sends the logo home and links nowhere else", () => {
    render(<App />);
    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual(["/"]);
    expect(document.querySelectorAll("a[href^='http']")).toHaveLength(0);
  });

  it("opens the mobile menu with all its content and closes it with Escape", async () => {
    const user = userEvent.setup();
    render(<App />);
    const toggle = screen.getByRole("button", { name: "Open menu" });
    await user.click(toggle);
    const menu = within(screen.getByRole("navigation", { name: "Mobile" }));
    for (const name of [...NAV_ITEMS, ...USE_CASES, "Free royalty calculator", "Book a demo", "Sign in"]) {
      expect(menu.getByRole("button", { name })).toBeTruthy();
    }
    await user.keyboard("{Escape}");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
    await waitFor(() => expect(screen.queryByRole("navigation", { name: "Mobile" })).toBeNull());
  });
});
