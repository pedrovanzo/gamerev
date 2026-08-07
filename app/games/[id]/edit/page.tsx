import { notFound } from "next/navigation";
import { GameForm } from "@/components/game-form";
import { STATIC_EXPORT } from "@/lib/build-flags";
import { updateGameFormAction } from "@/lib/games-actions";
import { getGameById, listGames } from "@/lib/games-repo";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return listGames().map((game) => ({ id: game.id }));
}

export default async function EditGamePage({ params }: PageProps) {
  const { id } = await params;
  const game = getGameById(id);

  if (!game) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-16">
      <h1 className="text-2xl font-semibold">Edit Game</h1>
      <GameForm
        action={STATIC_EXPORT ? undefined : updateGameFormAction.bind(null, id)}
        gameId={id}
        defaultValues={game}
        submitLabel="Save Changes"
      />
    </main>
  );
}
