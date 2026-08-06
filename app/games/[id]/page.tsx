import { notFound } from "next/navigation";
import { getGameById } from "@/lib/games-repo";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function GamePage({ params }: PageProps) {
  const { id } = await params;
  const game = getGameById(id);

  if (!game) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <img
        src={game.coverURL}
        alt={`${game.title} cover art`}
        className="h-64 w-48 rounded object-cover"
      />
      <h1 className="text-2xl font-semibold">{game.title}</h1>
      <p className="text-zinc-600">{game.genre}</p>
      <div className="flex flex-wrap justify-center gap-4">
        {game.inGameImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`${game.title} screenshot ${index + 1}`}
            className="h-40 w-64 rounded object-cover"
          />
        ))}
      </div>
    </main>
  );
}
