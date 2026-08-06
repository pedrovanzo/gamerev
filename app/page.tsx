import Link from "next/link";
import { games } from "@/lib/games";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-3xl font-semibold">gamerev</h1>
      <ul className="flex flex-col gap-2">
        {games.map((game) => (
          <li key={game.id}>
            <Link className="underline" href={`/games/${game.id}`}>
              {game.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
