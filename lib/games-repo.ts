import { readEntities, writeEntities } from "./json-store";
import { seedGames } from "./games-seed";

export type Game = {
  id: string;
  title: string;
  genre: string;
  coverURL: string;
  inGameImages: string[];
};

export type NewGame = Omit<Game, "id">;
export type GamePatch = Partial<NewGame>;

const DATA_FILE = "games.json";

function readGames(): Game[] {
  return readEntities<Game>(DATA_FILE, seedGames);
}

function nextIdFor(games: Game[]): string {
  const maxId = games.reduce((max, game) => Math.max(max, Number(game.id) || 0), 0);
  return String(maxId + 1);
}

export function listGames(): Game[] {
  return readGames();
}

export function getGameById(id: string): Game | undefined {
  return readGames().find((game) => game.id === id);
}

export function createGame(input: NewGame): Game {
  const games = readGames();
  const game: Game = { id: nextIdFor(games), ...input };
  games.push(game);
  writeEntities(DATA_FILE, games);
  return game;
}

export function updateGame(id: string, patch: GamePatch): Game | undefined {
  const games = readGames();
  const index = games.findIndex((game) => game.id === id);
  if (index === -1) return undefined;

  const updated = { ...games[index], ...patch };
  games[index] = updated;
  writeEntities(DATA_FILE, games);
  return updated;
}

export function deleteGame(id: string): boolean {
  const games = readGames();
  const index = games.findIndex((game) => game.id === id);
  if (index === -1) return false;

  games.splice(index, 1);
  writeEntities(DATA_FILE, games);
  return true;
}
