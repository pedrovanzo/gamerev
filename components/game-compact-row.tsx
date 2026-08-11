// Single-row dock-style hover for the compact view.
//
// No sibling interaction, no JS distance math. Each cover sits in a fixed
// grid cell that NEVER changes size — that fixed cell is the entire
// hover trigger. On hover, a separate pointer-events-none overlay layer
// fades and scales in from that cell's center, ballooning outward over
// neighbors in every direction. Because the overlay can't receive
// pointer events, the hoverable region is permanently the small static
// cell, never the animated/expanded visual — so the hover state can't
// be disturbed by its own animation, and there's nothing for a feedback
// loop to grab onto. Pure CSS (group-hover), no measurement, no state.
// Sparse pages (fewer than the fixed column count) just leave trailing
// grid columns empty — the row is naturally left-aligned and shorter,
// not stretched.

import Link from "next/link";
import { GameImage } from "@/components/game-image";
import type { Game } from "@/lib/games-repo";

type CompactRowProps = { items: Game[] };

const MAX_ITEMS_PER_PAGE = 15; // keep in sync with COMPACT_PAGE_SIZE in game-list.tsx

export function CompactRow({ items }: CompactRowProps) {
  return (
    <div className="py-4">
      <div
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${MAX_ITEMS_PER_PAGE}, minmax(0, 1fr))` }}
      >
        {items.map((game) => (
          <div key={game.id} className="group/thumb relative">
            <Link
              href={`/games/${game.id}`}
              className="block aspect-2/3 overflow-hidden rounded-sm border border-border"
            >
              <GameImage
                src={game.coverURL}
                alt={`${game.title} cover art`}
                className="h-full w-full object-cover"
              />
            </Link>
            <div className="pointer-events-none absolute inset-0 z-30 flex scale-100 items-center justify-center opacity-0 transition-all duration-200 ease-out group-hover/thumb:scale-[2.6] group-hover/thumb:opacity-100">
              <div className="aspect-2/3 h-full overflow-hidden rounded-sm border border-border shadow-2xl">
                <GameImage
                  src={game.coverURL}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
