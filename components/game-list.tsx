"use client";

import { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faList, faTableCellsLarge } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { CoverImage } from "@/components/cover-image";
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

type GameListProps = {
  games: Game[];
};

type ViewMode = "grid" | "list";

export function GameList({ games }: GameListProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [view, setView] = useState<ViewMode>("grid");

  const filtered = filterGames(games, query);
  const { items, totalPages } = paginateGames(filtered, page, PAGE_SIZE);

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
            onClick={() => setView("grid")}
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
            onClick={() => setView("list")}
          >
            <FontAwesomeIcon icon={faList} />
          </Button>
        </div>
      </div>

      {view === "grid" ? (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {items.map((game) => (
            <li key={game.id}>
              <Link
                href={`/games/${game.id}`}
                className="flex flex-col gap-2 rounded-lg p-2 transition-colors hover:bg-muted/50"
              >
                <span className="truncate rounded-md bg-muted px-2 py-1 text-center text-xs font-medium text-muted-foreground">
                  {game.genre}
                </span>
                <CoverImage
                  src={game.coverURL}
                  alt={`${game.title} cover art`}
                  className="aspect-[3/4] w-full"
                />
                <span className="truncate rounded-md bg-muted px-2 py-1 text-center text-sm font-medium">
                  {game.title}
                </span>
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
                className="flex items-center gap-4 py-3 transition-colors hover:bg-muted/50"
              >
                <CoverImage
                  src={game.coverURL}
                  alt={`${game.title} cover art`}
                  className="h-16 w-12"
                />
                <div className="flex flex-col">
                  <span className="font-medium">{game.title}</span>
                  <span className="text-sm text-muted-foreground">{game.genre}</span>
                </div>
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
