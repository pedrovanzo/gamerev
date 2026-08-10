import { GameList } from "@/components/game-list";
import { listGames } from "@/lib/games-repo";

export default function Home() {
  const games = listGames();

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-3xl font-semibold">gamerev</h1>
      <GameList games={games} />
    </main>
  );
}
