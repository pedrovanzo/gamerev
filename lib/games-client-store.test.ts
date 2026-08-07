import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as GamesClientStore from "./games-client-store";

let store: typeof GamesClientStore;

beforeEach(async () => {
  vi.resetModules();
  store = await import("./games-client-store");
});

describe("listGames", () => {
  it("returns all seeded games", () => {
    const games = store.listGames();
    expect(games.map((game) => game.title)).toEqual([
      "Chrono Trigger",
      "Hollow Knight",
      "Outer Wilds",
    ]);
  });
});

describe("getGameById", () => {
  it("returns the matching game", () => {
    expect(store.getGameById("1")?.title).toBe("Chrono Trigger");
  });

  it("returns undefined for an unknown id", () => {
    expect(store.getGameById("does-not-exist")).toBeUndefined();
  });
});

describe("createGame", () => {
  it("adds a new game and returns it with a generated id", () => {
    const created = store.createGame({
      title: "Celeste",
      genre: "Platformer",
      coverURL: "https://picsum.photos/seed/celeste/400/600",
      inGameImages: ["https://picsum.photos/seed/celeste-1/800/450"],
    });

    expect(created.id).toBeTruthy();
    expect(store.listGames()).toHaveLength(4);
    expect(store.getGameById(created.id)).toEqual(created);
  });
});

describe("updateGame", () => {
  it("patches an existing game", () => {
    const updated = store.updateGame("1", { genre: "Time-travel JRPG" });

    expect(updated?.genre).toBe("Time-travel JRPG");
    expect(store.getGameById("1")?.genre).toBe("Time-travel JRPG");
  });

  it("returns undefined for an unknown id", () => {
    expect(store.updateGame("does-not-exist", { title: "x" })).toBeUndefined();
  });
});

describe("deleteGame", () => {
  it("removes an existing game", () => {
    expect(store.deleteGame("1")).toBe(true);
    expect(store.getGameById("1")).toBeUndefined();
    expect(store.listGames()).toHaveLength(2);
  });

  it("returns false for an unknown id", () => {
    expect(store.deleteGame("does-not-exist")).toBe(false);
  });
});
