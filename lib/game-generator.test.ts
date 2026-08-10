import { describe, expect, it } from "vitest";
import { generateGame, generateGameTitle } from "./game-generator";
import { GENRES } from "./genres";
import { seedGames } from "./games-seed";

const EXISTING_TITLES = seedGames.map((game) => game.title);

describe("generateGameTitle", () => {
  it("never returns a title present in the given existing-titles list", () => {
    for (let i = 0; i < 50; i += 1) {
      const title = generateGameTitle(EXISTING_TITLES);
      expect(EXISTING_TITLES).not.toContain(title);
    }
  });

  it("is case-insensitively distinct from the existing-titles list", () => {
    const title = generateGameTitle(EXISTING_TITLES);
    expect(EXISTING_TITLES.map((t) => t.toLowerCase())).not.toContain(title.toLowerCase());
  });
});

describe("generateGame", () => {
  it("returns a genre that belongs to the fixed genre list", () => {
    for (let i = 0; i < 50; i += 1) {
      const game = generateGame(EXISTING_TITLES);
      expect(GENRES).toContain(game.genre);
    }
  });

  it("never generates a title already in the existing catalog", () => {
    for (let i = 0; i < 50; i += 1) {
      const game = generateGame(EXISTING_TITLES);
      expect(EXISTING_TITLES).not.toContain(game.title);
    }
  });

  it("returns a cover URL and at least one in-game image", () => {
    const game = generateGame(EXISTING_TITLES);
    expect(game.coverURL.length).toBeGreaterThan(0);
    expect(game.inGameImages.length).toBeGreaterThan(0);
  });

  it("keeps generating unique titles even as the existing-titles list grows", () => {
    const generated: string[] = [];
    for (let i = 0; i < 100; i += 1) {
      const title = generateGameTitle([...EXISTING_TITLES, ...generated]);
      expect(EXISTING_TITLES).not.toContain(title);
      expect(generated).not.toContain(title);
      generated.push(title);
    }
  });
});
