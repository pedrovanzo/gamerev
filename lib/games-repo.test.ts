import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type * as GamesRepo from "./games-repo";
import { GENRES } from "./genres";

const SEED_GAME_COUNT = 50;

let repo: typeof GamesRepo;
let dataDir: string;

beforeEach(async () => {
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "gamerev-games-"));
  process.env.GAMEREV_DATA_DIR = dataDir;
  vi.resetModules();
  repo = await import("./games-repo");
});

afterEach(() => {
  delete process.env.GAMEREV_DATA_DIR;
  fs.rmSync(dataDir, { recursive: true, force: true });
});

describe("listGames", () => {
  it("returns all 50 seeded games", () => {
    expect(repo.listGames()).toHaveLength(SEED_GAME_COUNT);
  });

  it("gives every game a genre from the fixed genre list", () => {
    const games = repo.listGames();
    expect(games.every((game) => GENRES.includes(game.genre as (typeof GENRES)[number]))).toBe(
      true,
    );
  });
});

describe("getGameById", () => {
  it("returns the matching game", () => {
    expect(repo.getGameById("1")?.title).toBe("Devil May Cry 5");
  });

  it("returns undefined for an unknown id", () => {
    expect(repo.getGameById("does-not-exist")).toBeUndefined();
  });
});

describe("createGame", () => {
  it("adds a new game and returns it with a generated id", () => {
    const created = repo.createGame({
      title: "Test Game",
      genre: "Platformer",
      coverURL: "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/library_600x900.jpg",
      inGameImages: ["https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg"],
    });

    expect(created.id).toBeTruthy();
    expect(repo.listGames()).toHaveLength(SEED_GAME_COUNT + 1);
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
    expect(repo.listGames()).toHaveLength(SEED_GAME_COUNT - 1);
  });

  it("returns false for an unknown id", () => {
    expect(repo.deleteGame("does-not-exist")).toBe(false);
  });
});

describe("persistence", () => {
  it("persists writes to disk so a fresh module import sees them", async () => {
    repo.createGame({
      title: "Test Game",
      genre: "Platformer",
      coverURL: "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/library_600x900.jpg",
      inGameImages: ["https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg"],
    });

    vi.resetModules();
    const reloaded: typeof GamesRepo = await import("./games-repo");

    expect(reloaded.listGames()).toHaveLength(SEED_GAME_COUNT + 1);
    expect(reloaded.listGames().map((game) => game.title)).toContain("Test Game");
  });
});
