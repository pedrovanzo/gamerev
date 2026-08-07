"use server";

import { revalidatePath } from "next/cache";
import {
  canModifyReview,
  createReview,
  deleteReview,
  getReviewById,
  updateReview,
  type NewReview,
  type ReviewPatch,
} from "@/lib/reviews-repo";

export async function createReviewAction(
  gameId: string,
  currentUserId: string | null,
  formData: FormData,
) {
  const review = createReview(parseReviewForm(gameId, currentUserId, formData));
  revalidatePath(`/games/${gameId}`);
  return review;
}

export async function updateReviewAction(
  id: string,
  gameId: string,
  currentUserId: string | null,
  formData: FormData,
) {
  const review = getReviewById(id);
  if (!review || !canModifyReview(review, currentUserId)) {
    return undefined;
  }

  const updated = updateReview(id, parseReviewPatch(formData));
  revalidatePath(`/games/${gameId}`);
  return updated;
}

export async function deleteReviewAction(
  id: string,
  gameId: string,
  currentUserId: string | null,
) {
  const review = getReviewById(id);
  if (!review || !canModifyReview(review, currentUserId)) {
    return;
  }

  deleteReview(id);
  revalidatePath(`/games/${gameId}`);
}

function parseReviewForm(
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

function parseReviewPatch(formData: FormData): ReviewPatch {
  return {
    score: Number(formData.get("score")),
    body: String(formData.get("body") ?? ""),
  };
}
