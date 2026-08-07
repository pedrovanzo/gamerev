import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type * as ReviewsRepo from "./reviews-repo";

let repo: typeof ReviewsRepo;
let dataDir: string;

beforeEach(async () => {
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "gamerev-reviews-"));
  process.env.GAMEREV_DATA_DIR = dataDir;
  vi.resetModules();
  repo = await import("./reviews-repo");
});

afterEach(() => {
  delete process.env.GAMEREV_DATA_DIR;
  fs.rmSync(dataDir, { recursive: true, force: true });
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
  it("adds a new review with a generated id", () => {
    const created = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Genuinely relaxing exploration game.",
    });

    expect(created.id).toBeTruthy();
    expect(created.createdAt).toBe(created.modifiedAt);
    expect(repo.listReviewsByGame("3")).toHaveLength(1);
    expect(repo.getReviewById(created.id)).toEqual(created);
  });

  it("assigns a null userId and a generated anonymous handle when no current user is given", () => {
    const created = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Genuinely relaxing exploration game.",
    });

    expect(created.userId).toBeNull();
    expect(created.anonymousHandle).toMatch(/^anonymous-\d{6}$/);
  });

  it("stores the current user's id and leaves anonymousHandle unset when logged in", () => {
    const created = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Genuinely relaxing exploration game.",
      currentUserId: "2",
    });

    expect(created.userId).toBe("2");
    expect(created.anonymousHandle).toBeUndefined();
  });
});

describe("canModifyReview", () => {
  it("returns true when the review's userId matches the current user", () => {
    const review = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Owned review.",
      currentUserId: "2",
    });

    expect(repo.canModifyReview(review, "2")).toBe(true);
  });

  it("returns false when the review's userId differs from the current user", () => {
    const review = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Owned review.",
      currentUserId: "2",
    });

    expect(repo.canModifyReview(review, "3")).toBe(false);
  });

  it("returns false for an anonymous review regardless of current user", () => {
    const review = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Anonymous review.",
    });

    expect(repo.canModifyReview(review, review.userId)).toBe(false);
    expect(repo.canModifyReview(review, "2")).toBe(false);
  });

  it("returns false when the current user is null", () => {
    const review = repo.createReview({
      gameId: "3",
      score: 4,
      body: "Owned review.",
      currentUserId: "2",
    });

    expect(repo.canModifyReview(review, null)).toBe(false);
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

describe("persistence", () => {
  it("persists writes to disk so a fresh module import sees them", async () => {
    repo.createReview({
      gameId: "3",
      score: 4,
      body: "Genuinely relaxing exploration game.",
    });

    vi.resetModules();
    const reloaded: typeof ReviewsRepo = await import("./reviews-repo");

    expect(reloaded.listReviewsByGame("3")).toHaveLength(1);
  });
});
