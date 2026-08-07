export type Review = {
  id: string;
  gameId: string;
  userId: string | null;
  anonymousHandle?: string;
  score: number;
  body: string;
  createdAt: string;
  modifiedAt: string;
};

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

export function canModifyReview(review: Review, currentUserId: string | null): boolean {
  if (review.userId === null) return false;
  return review.userId === currentUserId;
}

export function generateAnonymousHandle(): string {
  const digits = String(Math.floor(Math.random() * 1_000_000)).padStart(6, "0");
  return `anonymous-${digits}`;
}
