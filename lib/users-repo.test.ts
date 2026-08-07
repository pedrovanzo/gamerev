import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type * as UsersRepo from "./users-repo";

let repo: typeof UsersRepo;
let dataDir: string;

beforeEach(async () => {
  dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "gamerev-users-"));
  process.env.GAMEREV_DATA_DIR = dataDir;
  vi.resetModules();
  repo = await import("./users-repo");
});

afterEach(() => {
  delete process.env.GAMEREV_DATA_DIR;
  fs.rmSync(dataDir, { recursive: true, force: true });
});

describe("listUsers", () => {
  it("returns all seeded users", () => {
    const users = repo.listUsers();
    expect(users.map((user) => user.name)).toEqual([
      "Riko Tanaka",
      "Marcus Webb",
      "Priya Nair",
    ]);
  });
});

describe("getUserById", () => {
  it("returns the matching user", () => {
    expect(repo.getUserById("1")?.name).toBe("Riko Tanaka");
  });

  it("returns undefined for an unknown id", () => {
    expect(repo.getUserById("does-not-exist")).toBeUndefined();
  });
});
