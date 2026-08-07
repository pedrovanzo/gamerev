import { readEntities, writeEntities } from "./json-store";
import {
  canModifyReview,
  generateAnonymousHandle,
  getScoreLabel,
  SCORE_LABELS,
  type Review,
} from "./review-helpers";
import { seedReviews } from "./reviews-seed";

export { canModifyReview, getScoreLabel, SCORE_LABELS };
export type { Review };

export type NewReview = {
  gameId: string;
  score: number;
  body: string;
  currentUserId?: string | null;
};

export type ReviewPatch = Partial<Pick<Review, "score" | "body">>;

const DATA_FILE = "reviews.json";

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
  const userId = input.currentUserId ?? null;
  const review: Review = {
    id: nextIdFor(reviews),
    gameId: input.gameId,
    userId,
    ...(userId === null ? { anonymousHandle: generateAnonymousHandle() } : {}),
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
