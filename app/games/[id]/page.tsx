import { notFound } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { ReviewSection } from "@/components/review-section";
import { deleteGameFormAction } from "@/lib/games-actions";
import { getGameById, listGames } from "@/lib/games-repo";
import { listReviewsByGame } from "@/lib/reviews-repo";
import { listUsers } from "@/lib/users-repo";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  return listGames().map((game) => ({ id: game.id }));
}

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
      <p className="text-muted-foreground">{game.genre}</p>
      <div className="flex flex-wrap justify-center gap-4">
        {game.inGameImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`${game.title} screenshot ${index + 1}`}
            className="h-40 w-64 rounded-md object-cover"
          />
        ))}
      </div>
      <div className="flex gap-4">
        <Button variant="outline" asChild>
          <Link href={`/games/${game.id}/edit`}>
            <FontAwesomeIcon icon={faPencil} />
            Edit
          </Link>
        </Button>
        <form action={deleteGameFormAction.bind(null, game.id)}>
          <Button type="submit" variant="destructive">
            <FontAwesomeIcon icon={faTrash} />
            Delete
          </Button>
        </form>
      </div>
      <ReviewSection gameId={game.id} reviews={reviews} users={users} />
    </main>
  );
}
