import type { Game } from "./games-repo";

export function filterGames(games: Game[], query: string): Game[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return games;

  return games.filter(
    (game) =>
      game.title.toLowerCase().includes(normalized) ||
      game.genre.toLowerCase().includes(normalized),
  );
}

export type PaginatedGames = {
  items: Game[];
  totalPages: number;
};

export function paginateGames(games: Game[], page: number, pageSize: number): PaginatedGames {
  const totalPages = Math.max(1, Math.ceil(games.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;

  return {
    items: games.slice(start, start + pageSize),
    totalPages,
  };
}
