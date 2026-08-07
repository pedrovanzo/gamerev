import { seedGames } from "./games-seed";
import type { Game, GamePatch, NewGame } from "./games-repo";

export type { Game, GamePatch, NewGame };

let games: Game[] = seedGames.map((game) => ({ ...game }));

function nextIdFor(list: Game[]): string {
  const maxId = list.reduce((max, game) => Math.max(max, Number(game.id) || 0), 0);
  return String(maxId + 1);
}

export function listGames(): Game[] {
  return games;
}

export function getGameById(id: string): Game | undefined {
  return games.find((game) => game.id === id);
}

export function createGame(input: NewGame): Game {
  const game: Game = { id: nextIdFor(games), ...input };
  games = [...games, game];
  return game;
}

export function updateGame(id: string, patch: GamePatch): Game | undefined {
  const index = games.findIndex((game) => game.id === id);
  if (index === -1) return undefined;

  const updated = { ...games[index], ...patch };
  games = games.map((game, i) => (i === index ? updated : game));
  return updated;
}

export function deleteGame(id: string): boolean {
  const index = games.findIndex((game) => game.id === id);
  if (index === -1) return false;

  games = games.filter((game) => game.id !== id);
  return true;
}
