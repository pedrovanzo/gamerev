"use server";

import { revalidatePath } from "next/cache";
import {
  createReview,
  deleteReview,
  updateReview,
  type NewReview,
  type ReviewPatch,
} from "@/lib/reviews-repo";

export async function createReviewAction(gameId: string, formData: FormData) {
  const review = createReview(parseReviewForm(gameId, formData));
  revalidatePath(`/games/${gameId}`);
  return review;
}

export async function updateReviewAction(
  id: string,
  gameId: string,
  formData: FormData,
) {
  const review = updateReview(id, parseReviewPatch(formData));
  revalidatePath(`/games/${gameId}`);
  return review;
}

export async function deleteReviewAction(id: string, gameId: string) {
  deleteReview(id);
  revalidatePath(`/games/${gameId}`);
}

function parseReviewForm(gameId: string, formData: FormData): NewReview {
  return {
    gameId,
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
