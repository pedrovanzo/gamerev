import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { listGames } from "@/lib/games-repo";

export default function Home() {
  const games = listGames();

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-3xl font-semibold">gamerev</h1>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {games.map((game) => (
          <li key={game.id}>
            <Link href={`/games/${game.id}`}>
              <Card className="transition-colors hover:bg-muted/50">
                <CardContent>
                  <img
                    src={game.coverURL}
                    alt={`${game.title} cover art`}
                    className="h-48 w-full rounded-md object-cover"
                  />
                </CardContent>
                <CardHeader>
                  <CardTitle>{game.title}</CardTitle>
                  <CardDescription>{game.genre}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
