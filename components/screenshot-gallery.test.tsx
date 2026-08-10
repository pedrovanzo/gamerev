import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ScreenshotGallery } from "./screenshot-gallery";

const IMAGES = [
  "https://example.com/1.jpg",
  "https://example.com/2.jpg",
  "https://example.com/3.jpg",
];

describe("ScreenshotGallery", () => {
  it("does not show the lightbox until a thumbnail is activated", () => {
    render(<ScreenshotGallery gameTitle="Test Game" images={IMAGES} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the lightbox on the clicked screenshot", () => {
    render(<ScreenshotGallery gameTitle="Test Game" images={IMAGES} />);

    fireEvent.click(screen.getByRole("button", { name: /screenshot 2/i }));

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
  });

  it("moves to the next and previous image without closing the lightbox", () => {
    render(<ScreenshotGallery gameTitle="Test Game" images={IMAGES} />);

    fireEvent.click(screen.getByRole("button", { name: /screenshot 2/i }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("3 / 3")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("disables the previous button on the first image and the next button on the last", () => {
    render(<ScreenshotGallery gameTitle="Test Game" images={IMAGES} />);

    fireEvent.click(screen.getByRole("button", { name: /screenshot 1/i }));
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next" })).not.toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
  });

  it("closes when dismissed", () => {
    render(<ScreenshotGallery gameTitle="Test Game" images={IMAGES} />);

    fireEvent.click(screen.getByRole("button", { name: /screenshot 1/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
