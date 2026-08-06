import { GameForm } from "@/components/game-form";
import { createGameFormAction } from "@/lib/games-actions";

export default function NewGamePage() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-2xl font-semibold">Add Game</h1>
      <GameForm action={createGameFormAction} submitLabel="Create Game" />
    </main>
  );
}
