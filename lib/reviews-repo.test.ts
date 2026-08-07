import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as ReviewsRepo from "./reviews-repo";

let repo: typeof ReviewsRepo;

beforeEach(async () => {
  vi.resetModules();
  repo = await import("./reviews-repo");
});

describe("getScoreLabel", () => {
  it("returns the Steam-style label for each score", () => {
    expect(repo.getScoreLabel(1)).toBe("Very Negative");
    expect(repo.getScoreLabel(2)).toBe("Negative");
    expect(repo.getScoreLabel(3)).toBe("Mixed");
    expect(repo.getScoreLabel(4)).toBe("Positive");
    expect(repo.getScoreLabel(5)).toBe("Very Positive");
  });
});

describe("listReviewsByGame", () => {
  it("returns only reviews belonging to the given game", () => {
    const reviews = repo.listReviewsByGame("1");
    expect(reviews).toHaveLength(2);
    expect(reviews.every((review) => review.gameId === "1")).toBe(true);
  });

  it("returns an empty array for a game with no reviews", () => {
    expect(repo.listReviewsByGame("3")).toEqual([]);
  });
});

describe("getReviewById", () => {
  it("returns the matching review", () => {
    expect(repo.getReviewById("1")?.body).toContain("time-travel");
  });

  it("returns undefined for an unknown id", () => {
    expect(repo.getReviewById("does-not-exist")).toBeUndefined();
  });
});

describe("createReview", () => {
  it("adds a new review with a generated id and placeholder author", () => {
    const created = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Genuinely relaxing exploration game.",
    });

    expect(created.id).toBeTruthy();
    expect(created.author).toBe("Anonymous");
    expect(created.createdAt).toBe(created.modifiedAt);
    expect(repo.listReviewsByGame("3")).toHaveLength(1);
    expect(repo.getReviewById(created.id)).toEqual(created);
  });
});

describe("updateReview", () => {
  it("patches an existing review and bumps modifiedAt", async () => {
    const original = repo.getReviewById("1");

    vi.useFakeTimers();
    vi.setSystemTime(new Date(original!.modifiedAt).getTime() + 60_000);

    const updated = repo.updateReview("1", { score: 3, body: "Revised opinion." });

    expect(updated?.score).toBe(3);
    expect(updated?.body).toBe("Revised opinion.");
    expect(updated?.modifiedAt).not.toBe(original?.modifiedAt);
    expect(updated?.createdAt).toBe(original?.createdAt);
    expect(repo.getReviewById("1")?.body).toBe("Revised opinion.");

    vi.useRealTimers();
  });

  it("returns undefined for an unknown id", () => {
    expect(repo.updateReview("does-not-exist", { score: 1 })).toBeUndefined();
  });
});

describe("deleteReview", () => {
  it("removes an existing review", () => {
    expect(repo.deleteReview("1")).toBe(true);
    expect(repo.getReviewById("1")).toBeUndefined();
    expect(repo.listReviewsByGame("1")).toHaveLength(1);
  });

  it("returns false for an unknown id", () => {
    expect(repo.deleteReview("does-not-exist")).toBe(false);
  });
});
