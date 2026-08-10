import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as GamesClientStore from "./games-client-store";
import { GENRES } from "./genres";

const SEED_GAME_COUNT = 50;

let store: typeof GamesClientStore;

beforeEach(async () => {
  localStorage.clear();
  vi.resetModules();
  store = await import("./games-client-store");
});

describe("listGames", () => {
  it("returns all 50 seeded games", () => {
    expect(store.listGames()).toHaveLength(SEED_GAME_COUNT);
  });

  it("gives every game a genre from the fixed genre list", () => {
    const games = store.listGames();
    expect(games.every((game) => GENRES.includes(game.genre as (typeof GENRES)[number]))).toBe(
      true,
    );
  });
});

describe("getGameById", () => {
  it("returns the matching game", () => {
    expect(store.getGameById("1")?.title).toBe("Devil May Cry 5");
  });

  it("returns undefined for an unknown id", () => {
    expect(store.getGameById("does-not-exist")).toBeUndefined();
  });
});

describe("createGame", () => {
  it("adds a new game and returns it with a generated id", () => {
    const created = store.createGame({
      title: "Test Game",
      genre: "Platformer",
      coverURL: "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/library_600x900.jpg",
      inGameImages: ["https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg"],
    });

    expect(created.id).toBeTruthy();
    expect(store.listGames()).toHaveLength(SEED_GAME_COUNT + 1);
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
    expect(store.listGames()).toHaveLength(SEED_GAME_COUNT - 1);
  });

  it("returns false for an unknown id", () => {
    expect(store.deleteGame("does-not-exist")).toBe(false);
  });
});

describe("persistence", () => {
  it("persists writes to localStorage so a fresh module import sees them", async () => {
    store.createGame({
      title: "Test Game",
      genre: "Platformer",
      coverURL: "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/library_600x900.jpg",
      inGameImages: ["https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg"],
    });

    vi.resetModules();
    const reloaded: typeof GamesClientStore = await import("./games-client-store");

    expect(reloaded.listGames()).toHaveLength(SEED_GAME_COUNT + 1);
    expect(reloaded.listGames().map((game) => game.title)).toContain("Test Game");
  });
});
