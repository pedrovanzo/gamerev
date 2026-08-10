import { describe, expect, it } from "vitest";
import { filterGames, paginateGames } from "./game-list";
import type { Game } from "./games-repo";

function makeGame(overrides: Partial<Game>): Game {
  return {
    id: "1",
    title: "Title",
    genre: "Action",
    coverURL: "https://example.com/cover.jpg",
    inGameImages: [],
    ...overrides,
  };
}

describe("filterGames", () => {
  const games = [
    makeGame({ id: "1", title: "Devil May Cry 5", genre: "Action" }),
    makeGame({ id: "2", title: "Final Fantasy VII Remake", genre: "RPG" }),
    makeGame({ id: "3", title: "Persona 5", genre: "RPG" }),
  ];

  it("matches on a title substring", () => {
    expect(filterGames(games, "may cry")).toEqual([games[0]]);
  });

  it("matches on a genre substring", () => {
    expect(filterGames(games, "RPG")).toEqual([games[1], games[2]]);
  });

  it("is case-insensitive", () => {
    expect(filterGames(games, "DEVIL")).toEqual([games[0]]);
  });

  it("returns everything for an empty query", () => {
    expect(filterGames(games, "")).toEqual(games);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterGames(games, "no such game")).toEqual([]);
  });
});

describe("paginateGames", () => {
  const games = Array.from({ length: 25 }, (_, i) =>
    makeGame({ id: String(i + 1), title: `Game ${i + 1}` }),
  );

  it("returns the correct slice for a given page", () => {
    const { items } = paginateGames(games, 2, 10);
    expect(items.map((g) => g.id)).toEqual(["11", "12", "13", "14", "15", "16", "17", "18", "19", "20"]);
  });

  it("returns the correct total page count", () => {
    expect(paginateGames(games, 1, 10).totalPages).toBe(3);
  });

  it("returns the remaining items on the last page", () => {
    const { items } = paginateGames(games, 3, 10);
    expect(items.map((g) => g.id)).toEqual(["21", "22", "23", "24", "25"]);
  });

  it("clamps to the first page when given a page below 1", () => {
    const { items } = paginateGames(games, 0, 10);
    expect(items.map((g) => g.id)).toEqual(games.slice(0, 10).map((g) => g.id));
  });

  it("clamps to the last page when given a page beyond the total", () => {
    const { items } = paginateGames(games, 99, 10);
    expect(items.map((g) => g.id)).toEqual(["21", "22", "23", "24", "25"]);
  });

  it("returns a single page when the list is smaller than the page size", () => {
    const small = games.slice(0, 3);
    const { items, totalPages } = paginateGames(small, 1, 10);
    expect(items).toEqual(small);
    expect(totalPages).toBe(1);
  });
});
