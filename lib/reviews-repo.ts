import { readEntities, writeEntities } from "./json-store";

export type Review = {
  id: string;
  gameId: string;
  author: string;
  score: number;
  body: string;
  createdAt: string;
  modifiedAt: string;
};

export type NewReview = {
  gameId: string;
  score: number;
  body: string;
};

export type ReviewPatch = Partial<Pick<Review, "score" | "body">>;

const DATA_FILE = "reviews.json";

const PLACEHOLDER_AUTHOR = "Anonymous";

export const SCORE_LABELS: Record<number, string> = {
  1: "Very Negative",
  2: "Negative",
  3: "Mixed",
  4: "Positive",
  5: "Very Positive",
};

export function getScoreLabel(score: number): string {
  return SCORE_LABELS[score] ?? "Unknown";
}

const seedReviews: Review[] = [
  {
    id: "1",
    gameId: "1",
    author: PLACEHOLDER_AUTHOR,
    score: 5,
    body: "A timeless classic — the time-travel mechanics still hold up.",
    createdAt: "2024-01-10T12:00:00.000Z",
    modifiedAt: "2024-01-10T12:00:00.000Z",
  },
  {
    id: "2",
    gameId: "1",
    author: PLACEHOLDER_AUTHOR,
    score: 4,
    body: "Great story, a bit slow in the middle act.",
    createdAt: "2024-02-05T09:30:00.000Z",
    modifiedAt: "2024-02-05T09:30:00.000Z",
  },
  {
    id: "3",
    gameId: "2",
    author: PLACEHOLDER_AUTHOR,
    score: 5,
    body: "Tight controls and a beautiful, moody world.",
    createdAt: "2024-03-01T18:15:00.000Z",
    modifiedAt: "2024-03-01T18:15:00.000Z",
  },
];

function readReviews(): Review[] {
  return readEntities<Review>(DATA_FILE, seedReviews);
}

function nextIdFor(reviews: Review[]): string {
  const maxId = reviews.reduce((max, review) => Math.max(max, Number(review.id) || 0), 0);
  return String(maxId + 1);
}

export function listReviewsByGame(gameId: string): Review[] {
  return readReviews().filter((review) => review.gameId === gameId);
}

export function getReviewById(id: string): Review | undefined {
  return readReviews().find((review) => review.id === id);
}

export function createReview(input: NewReview): Review {
  const reviews = readReviews();
  const now = new Date().toISOString();
  const review: Review = {
    id: nextIdFor(reviews),
    gameId: input.gameId,
    author: PLACEHOLDER_AUTHOR,
    score: input.score,
    body: input.body,
    createdAt: now,
    modifiedAt: now,
  };
  reviews.push(review);
  writeEntities(DATA_FILE, reviews);
  return review;
}

export function updateReview(id: string, patch: ReviewPatch): Review | undefined {
  const reviews = readReviews();
  const index = reviews.findIndex((review) => review.id === id);
  if (index === -1) return undefined;

  const updated = {
    ...reviews[index],
    ...patch,
    modifiedAt: new Date().toISOString(),
  };
  reviews[index] = updated;
  writeEntities(DATA_FILE, reviews);
  return updated;
}

export function deleteReview(id: string): boolean {
  const reviews = readReviews();
  const index = reviews.findIndex((review) => review.id === id);
  if (index === -1) return false;

  reviews.splice(index, 1);
  writeEntities(DATA_FILE, reviews);
  return true;
}
