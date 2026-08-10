import { notFound } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil } from "@fortawesome/free-solid-svg-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeleteGameButton } from "@/components/delete-game-button";
import { ReviewSection } from "@/components/review-section";
import { getGameById, listGames } from "@/lib/games-repo";
import { getOverallVerdict } from "@/lib/review-helpers";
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
  const verdict = getOverallVerdict(reviews);

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 p-6 sm:p-10">
      <div className="flex flex-col gap-8 sm:flex-row">
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <img
            src={game.coverURL}
            alt={`${game.title} cover art`}
            className="h-64 w-48 rounded-lg object-cover ring-1 ring-border"
          />
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={`/games/${game.id}/edit`}>
                <FontAwesomeIcon icon={faPencil} />
                Edit
              </Link>
            </Button>
            <DeleteGameButton gameId={game.id} />
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{game.title}</h1>
            <p className="text-muted-foreground">{game.genre}</p>
          </div>

          <Card className="w-fit">
            <CardHeader>
              <CardTitle>Overall Verdict</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-2">
              <Badge variant={verdict.reviewCount === 0 ? "outline" : "default"}>
                {verdict.label}
              </Badge>
              {verdict.reviewCount > 0 && (
                <span className="text-sm text-muted-foreground">
                  ({verdict.reviewCount} review{verdict.reviewCount === 1 ? "" : "s"})
                </span>
              )}
            </CardContent>
          </Card>

          {game.inGameImages.length > 0 && (
            <div className="flex flex-col gap-2">
              <h2 className="text-sm font-medium text-muted-foreground">Screenshots</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {game.inGameImages.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${game.title} screenshot ${index + 1}`}
                    className="aspect-video w-full rounded-md object-cover ring-1 ring-border transition hover:ring-primary/60"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <ReviewSection gameId={game.id} reviews={reviews} users={users} />
    </main>
  );
}
