import type { NewReview, ReviewPatch } from "./reviews-repo";

export function parseReviewForm(
  gameId: string,
  currentUserId: string | null,
  formData: FormData,
): NewReview {
  return {
    gameId,
    currentUserId,
    score: Number(formData.get("score")),
    body: String(formData.get("body") ?? ""),
  };
}

export function parseReviewPatch(formData: FormData): ReviewPatch {
  return {
    score: Number(formData.get("score")),
    body: String(formData.get("body") ?? ""),
  };
}
