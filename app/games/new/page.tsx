import { GameForm } from "@/components/game-form";
import { STATIC_EXPORT } from "@/lib/build-flags";
import { createGameFormAction } from "@/lib/games-actions";
import { listGames } from "@/lib/games-repo";

export default function NewGamePage() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-2xl font-semibold">Add Game</h1>
      <GameForm
        action={STATIC_EXPORT ? undefined : createGameFormAction}
        submitLabel="Create Game"
        existingTitles={listGames().map((game) => game.title)}
      />
    </main>
  );
}
