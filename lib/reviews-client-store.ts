import { seedReviews } from "./reviews-seed";
import {
  canModifyReview,
  generateAnonymousHandle,
  getScoreLabel,
  SCORE_LABELS,
  type Review,
} from "./review-helpers";
import type { NewReview, ReviewPatch } from "./reviews-repo";

export { canModifyReview, getScoreLabel, SCORE_LABELS };
export type { Review, NewReview, ReviewPatch };

let reviews: Review[] = seedReviews.map((review) => ({ ...review }));

function nextIdFor(list: Review[]): string {
  const maxId = list.reduce((max, review) => Math.max(max, Number(review.id) || 0), 0);
  return String(maxId + 1);
}

export function listReviewsByGame(gameId: string): Review[] {
  return reviews.filter((review) => review.gameId === gameId);
}

export function getReviewById(id: string): Review | undefined {
  return reviews.find((review) => review.id === id);
}

export function createReview(input: NewReview): Review {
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
  reviews = [...reviews, review];
  return review;
}

export function updateReview(id: string, patch: ReviewPatch): Review | undefined {
  const index = reviews.findIndex((review) => review.id === id);
  if (index === -1) return undefined;

  const updated = {
    ...reviews[index],
    ...patch,
    modifiedAt: new Date().toISOString(),
  };
  reviews = reviews.map((review, i) => (i === index ? updated : review));
  return updated;
}

export function deleteReview(id: string): boolean {
  const index = reviews.findIndex((review) => review.id === id);
  if (index === -1) return false;

  reviews = reviews.filter((review) => review.id !== id);
  return true;
}
