import type { Review } from "./review-helpers";
import { seedGames } from "./games-seed";

const BODIES_BY_SCORE: Record<number, string[]> = {
  5: [
    "Absolutely phenomenal — one of the best experiences I've had in years.",
    "Every part of this exceeded my expectations. Can't recommend it enough.",
    "A masterpiece from start to finish. Already planning a replay.",
  ],
  4: [
    "Really solid overall, with just a few rough edges.",
    "Great fun, though a couple of systems could use more polish.",
    "Enjoyed my time with this a lot — minor gripes aside.",
  ],
  3: [
    "Decent, but it doesn't quite stand out from the crowd.",
    "Has its moments, but also some frustrating parts.",
    "Mixed bag — good ideas, uneven execution.",
  ],
  2: [
    "Didn't click with me — too many issues got in the way.",
    "Some interesting ideas buried under bugs and rough design.",
    "Below expectations; hard to recommend as-is.",
  ],
  1: [
    "Really disappointing, wouldn't recommend.",
    "Frustrating from start to finish.",
    "Not worth the time or money, unfortunately.",
  ],
};

const SCORE_PATTERNS: number[][] = [
  [5, 4, 5],
  [4, 5, 4],
  [5, 5, 4],
  [3, 4, 5],
  [4, 4, 3],
  [5, 3, 4],
  [2, 4, 5],
  [4, 5, 5],
];

const BASE_DATE_MS = Date.UTC(2024, 0, 10, 12, 0, 0);
const DAY_MS = 24 * 60 * 60 * 1000;

function buildSeedReviews(): Review[] {
  const reviews: Review[] = [];
  let reviewCounter = 0;

  seedGames.forEach((game, gameIndex) => {
    const pattern = SCORE_PATTERNS[gameIndex % SCORE_PATTERNS.length];
    pattern.forEach((score, reviewIndex) => {
      reviewCounter += 1;
      const bodies = BODIES_BY_SCORE[score];
      const body = bodies[(gameIndex + reviewIndex) % bodies.length];
      const timestamp = new Date(BASE_DATE_MS + reviewCounter * DAY_MS).toISOString();

      reviews.push({
        id: String(reviewCounter),
        gameId: game.id,
        userId: null,
        anonymousHandle: `anonymous-${String(reviewCounter).padStart(6, "0")}`,
        score,
        body,
        createdAt: timestamp,
        modifiedAt: timestamp,
      });
    });
  });

  return reviews;
}

export const seedReviews: Review[] = buildSeedReviews();
