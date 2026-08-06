import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as GamesRepo from "./games-repo";

let repo: typeof GamesRepo;

beforeEach(async () => {
  vi.resetModules();
  repo = await import("./games-repo");
});

describe("listGames", () => {
  it("returns all seeded games", () => {
    const games = repo.listGames();
    expect(games.map((game) => game.title)).toEqual([
      "Chrono Trigger",
      "Hollow Knight",
      "Outer Wilds",
    ]);
  });
});

describe("getGameById", () => {
  it("returns the matching game", () => {
    expect(repo.getGameById("1")?.title).toBe("Chrono Trigger");
  });

  it("returns undefined for an unknown id", () => {
    expect(repo.getGameById("does-not-exist")).toBeUndefined();
  });
});

describe("createGame", () => {
  it("adds a new game and returns it with a generated id", () => {
    const created = repo.createGame({
      title: "Celeste",
      genre: "Platformer",
      coverURL: "https://picsum.photos/seed/celeste/400/600",
      inGameImages: ["https://picsum.photos/seed/celeste-1/800/450"],
    });

    expect(created.id).toBeTruthy();
    expect(repo.listGames()).toHaveLength(4);
    expect(repo.getGameById(created.id)).toEqual(created);
  });
});

describe("updateGame", () => {
  it("patches an existing game", () => {
    const updated = repo.updateGame("1", { genre: "Time-travel JRPG" });

    expect(updated?.genre).toBe("Time-travel JRPG");
    expect(repo.getGameById("1")?.genre).toBe("Time-travel JRPG");
  });

  it("returns undefined for an unknown id", () => {
    expect(repo.updateGame("does-not-exist", { title: "x" })).toBeUndefined();
  });
});

describe("deleteGame", () => {
  it("removes an existing game", () => {
    expect(repo.deleteGame("1")).toBe(true);
    expect(repo.getGameById("1")).toBeUndefined();
    expect(repo.listGames()).toHaveLength(2);
  });

  it("returns false for an unknown id", () => {
    expect(repo.deleteGame("does-not-exist")).toBe(false);
  });
});
