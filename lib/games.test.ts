import { describe, expect, it } from "vitest";
import { getGameById, games } from "./games";

describe("getGameById", () => {
  it("returns the matching game", () => {
    expect(getGameById("1")).toEqual(games[0]);
  });

  it("returns undefined for an unknown id", () => {
    expect(getGameById("does-not-exist")).toBeUndefined();
  });
});
