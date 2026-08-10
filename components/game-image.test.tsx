import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GameImage } from "./game-image";

describe("GameImage", () => {
  it("renders the underlying image by default", () => {
    render(<GameImage src="https://example.com/cover.jpg" alt="Cover art" />);

    const img = screen.getByRole("img", { name: "Cover art" });
    expect(img.tagName).toBe("IMG");
    expect(img).toHaveAttribute("src", "https://example.com/cover.jpg");
  });

  it("renders the fallback placeholder after the image fails to load", () => {
    render(<GameImage src="https://example.com/cover.jpg" alt="Cover art" />);

    fireEvent.error(screen.getByRole("img", { name: "Cover art" }));

    const fallback = screen.getByRole("img", { name: "Cover art" });
    expect(fallback.tagName.toLowerCase()).toBe("svg");
  });
});
