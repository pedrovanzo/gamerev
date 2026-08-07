import Link from "next/link";
import { notFound } from "next/navigation";
import { ReviewSection } from "@/components/review-section";
import { deleteGameFormAction } from "@/lib/games-actions";
import { getGameById } from "@/lib/games-repo";
import { listReviewsByGame } from "@/lib/reviews-repo";
import { listUsers } from "@/lib/users-repo";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function GamePage({ params }: PageProps) {
  const { id } = await params;
  const game = getGameById(id);

  if (!game) {
    notFound();
  }

  const reviews = listReviewsByGame(game.id);
  const users = listUsers();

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
      <div className="flex gap-4">
        <Link
          href={`/games/${game.id}/edit`}
          className="rounded border border-zinc-300 px-4 py-2 text-sm hover:border-zinc-400"
        >
          Edit
        </Link>
        <form action={deleteGameFormAction.bind(null, game.id)}>
          <button
            type="submit"
            className="rounded border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-50"
          >
            Delete
          </button>
        </form>
      </div>
      <ReviewSection gameId={game.id} reviews={reviews} users={users} />
    </main>
  );
}
