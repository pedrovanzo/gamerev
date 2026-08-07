import {
  canModifyReview,
  createReview,
  deleteReview,
  getReviewById,
  updateReview,
} from "@/lib/reviews-client-store";
import { parseReviewForm, parseReviewPatch } from "@/lib/review-form-parse";

// Aliased in for "@/lib/reviews-actions" under NEXT_PUBLIC_STATIC_EXPORT (see
// next.config.ts) so the static-export bundle never sees the "use server"
// module or its fs-backed dependencies. Mutating components branch on
// STATIC_EXPORT and call the client store directly, so these are only
// reachable if something calls them without going through that branch.

export async function createReviewAction(
  gameId: string,
  currentUserId: string | null,
  formData: FormData,
) {
  return createReview(parseReviewForm(gameId, currentUserId, formData));
}

export async function updateReviewAction(
  id: string,
  _gameId: string,
  currentUserId: string | null,
  formData: FormData,
) {
  const review = getReviewById(id);
  if (!review || !canModifyReview(review, currentUserId)) {
    return undefined;
  }

  return updateReview(id, parseReviewPatch(formData));
}

export async function deleteReviewAction(
  id: string,
  _gameId: string,
  currentUserId: string | null,
) {
  const review = getReviewById(id);
  if (!review || !canModifyReview(review, currentUserId)) {
    return;
  }

  deleteReview(id);
}
