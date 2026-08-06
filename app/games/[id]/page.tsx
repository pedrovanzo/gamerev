import { notFound } from "next/navigation";
import { getGameById } from "@/lib/games";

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
    <main className="flex min-h-screen flex-col items-center gap-4 p-16">
      <h1 className="text-2xl font-semibold">{game.title}</h1>
      <p className="text-zinc-600">Review placeholder for game {game.id}.</p>
    </main>
  );
}
