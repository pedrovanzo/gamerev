"use client";

import { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilm, faList, faTableCellsLarge } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/cover-image";
import { GameImage } from "@/components/game-image";
import { CompactRow } from "@/components/game-compact-row";
import { Input } from "@/components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { filterGames, paginateGames } from "@/lib/game-list";
import type { Game } from "@/lib/games-repo";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 10;
const COMPACT_PAGE_SIZE = 15;

type GameListProps = {
  games: Game[];
};

type ViewMode = "grid" | "list" | "compact";

export function GameList({ games }: GameListProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<ViewMode>("grid");

  const filtered = filterGames(games, query);
  const { items, totalPages } = paginateGames(
    filtered,
    page,
    view === "compact" ? COMPACT_PAGE_SIZE : PAGE_SIZE,
  );

  return (
    <div className="flex w-full max-w-5xl flex-col gap-4">
      <div className="flex items-center gap-2">
        <Input
          type="search"
          placeholder="Search by title or genre..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          aria-label="Search games"
        />
        <div className="flex shrink-0 gap-1" role="group" aria-label="View mode">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            className={cn(view === "grid" && "bg-muted text-foreground")}
            onClick={() => {
              setView("grid");
              setPage(1);
            }}
          >
            <FontAwesomeIcon icon={faTableCellsLarge} />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="List view"
            aria-pressed={view === "list"}
            className={cn(view === "list" && "bg-muted text-foreground")}
            onClick={() => {
              setView("list");
              setPage(1);
            }}
          >
            <FontAwesomeIcon icon={faList} />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label="Dock row view"
            aria-pressed={view === "compact"}
            className={cn(view === "compact" && "bg-muted text-foreground")}
            onClick={() => {
              setView("compact");
              setPage(1);
            }}
          >
            <FontAwesomeIcon icon={faFilm} />
          </Button>
        </div>
      </div>

      {view === "compact" ? (
        <CompactRow items={items} />
      ) : view === "grid" ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {items.map((game) => (
            <li key={game.id}>
              <Link
                href={`/games/${game.id}`}
                className="group relative block overflow-hidden rounded-lg transition-transform hover:-translate-y-0.5"
              >
                <CoverImage
                  src={game.coverURL}
                  alt={`${game.title} cover art`}
                  className="aspect-2/3 w-full"
                />
                <div className="pointer-events-none absolute inset-0 hidden flex-col justify-end gap-1 rounded-lg bg-linear-to-t from-black/85 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-200 md:flex md:group-hover:opacity-100">
                  <span className="truncate text-xs font-medium text-white/80">{game.genre}</span>
                  <span className="truncate text-sm font-semibold text-white">{game.title}</span>
                </div>
              </Link>
            </li>
          ))}
          {items.length === 0 && (
            <li className="col-span-full py-6 text-center text-sm text-muted-foreground">
              No games found.
            </li>
          )}
        </ul>
      ) : (
        <ul className="flex flex-col divide-y divide-border">
          {items.map((game) => (
            <li key={game.id}>
              <Link
                href={`/games/${game.id}`}
                className="flex items-center gap-3 rounded-md px-2 py-1.5 transition-colors hover:bg-muted/50"
              >
                <span className="group/thumb relative shrink-0">
                  <span className="block aspect-2/3 h-8 overflow-hidden rounded-sm border border-border">
                    <GameImage
                      src={game.coverURL}
                      alt={`${game.title} cover art`}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  <span className="pointer-events-none absolute bottom-0 left-full z-30 ml-2 block aspect-2/3 h-32 scale-95 overflow-hidden rounded-sm border border-border opacity-0 shadow-xl transition-all duration-150 group-hover/thumb:scale-100 group-hover/thumb:opacity-100">
                    <GameImage src={game.coverURL} alt="" className="h-full w-full object-cover" />
                  </span>
                </span>
                <span className="flex min-w-0 flex-1 items-baseline gap-2 truncate">
                  <span className="truncate text-sm font-medium">{game.title}</span>
                  <span className="shrink-0 text-xs text-muted-foreground">·</span>
                  <span className="truncate text-xs text-muted-foreground">{game.genre}</span>
                </span>
              </Link>
            </li>
          ))}
          {items.length === 0 && (
            <li className="py-6 text-center text-sm text-muted-foreground">No games found.</li>
          )}
        </ul>
      )}

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                aria-disabled={page === 1}
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.max(1, p - 1));
                }}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
              <PaginationItem key={pageNumber}>
                <PaginationLink
                  href="#"
                  isActive={pageNumber === page}
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(pageNumber);
                  }}
                >
                  {pageNumber}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                aria-disabled={page === totalPages}
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.min(totalPages, p + 1));
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
