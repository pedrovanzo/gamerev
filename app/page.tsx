import Link from "next/link";
import { listGames } from "@/lib/games-repo";

export default function Home() {
  const games = listGames();

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-3xl font-semibold">gamerev</h1>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {games.map((game) => (
          <li key={game.id}>
            <Link
              href={`/games/${game.id}`}
              className="flex flex-col gap-2 rounded-lg border border-zinc-200 p-4 hover:border-zinc-400"
            >
              <img
                src={game.coverURL}
                alt={`${game.title} cover art`}
                className="h-48 w-full rounded object-cover"
              />
              <span className="font-medium">{game.title}</span>
              <span className="text-sm text-zinc-600">{game.genre}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
