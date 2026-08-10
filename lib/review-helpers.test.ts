import { describe, expect, it } from "vitest";
import { getOverallVerdict, type Review } from "./review-helpers";

function makeReview(overrides: Partial<Review>): Review {
  return {
    id: "1",
    gameId: "game-1",
    userId: "user-1",
    score: 3,
    body: "",
    createdAt: "2024-01-01T00:00:00.000Z",
    modifiedAt: "2024-01-01T00:00:00.000Z",
    ...overrides,
  };
}

describe("getOverallVerdict", () => {
  it("returns a 'no reviews yet' result for an empty list", () => {
    expect(getOverallVerdict([])).toEqual({ label: "No reviews yet", reviewCount: 0 });
  });

  it("returns the matching label for a single review", () => {
    const reviews = [makeReview({ score: 5 })];
    expect(getOverallVerdict(reviews)).toEqual({ label: "Very Positive", reviewCount: 1 });
  });

  it("averages a range of low scores", () => {
    const reviews = [makeReview({ score: 1 }), makeReview({ score: 1 }), makeReview({ score: 2 })];
    expect(getOverallVerdict(reviews)).toEqual({ label: "Very Negative", reviewCount: 3 });
  });

  it("averages a range of high scores", () => {
    const reviews = [makeReview({ score: 4 }), makeReview({ score: 4 }), makeReview({ score: 5 })];
    expect(getOverallVerdict(reviews)).toEqual({ label: "Positive", reviewCount: 3 });
  });

  it("rounds a midpoint average to the nearest label", () => {
    const reviews = [makeReview({ score: 2 }), makeReview({ score: 3 })];
    expect(getOverallVerdict(reviews)).toEqual({ label: "Mixed", reviewCount: 2 });
  });
});
