"use client";

import { useState } from "react";
import Link from "next/link";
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

const PAGE_SIZE = 10;

type GameListProps = {
  games: Game[];
};

export function GameList({ games }: GameListProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = filterGames(games, query);
  const { items, totalPages } = paginateGames(filtered, page, PAGE_SIZE);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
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
      <ul className="flex flex-col divide-y divide-border">
        {items.map((game) => (
          <li key={game.id}>
            <Link
              href={`/games/${game.id}`}
              className="flex items-center gap-4 py-3 transition-colors hover:bg-muted/50"
            >
              <img
                src={game.coverURL}
                alt={`${game.title} cover art`}
                className="h-16 w-12 rounded object-cover"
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
