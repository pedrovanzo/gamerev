"use client";

import { useState } from "react";
import { ReviewModal } from "@/components/review-modal";
import { deleteReviewAction } from "@/lib/reviews-actions";
import { getScoreLabel, type Review } from "@/lib/reviews-repo";

type ReviewSectionProps = {
  gameId: string;
  reviews: Review[];
};

export function ReviewSection({ gameId, reviews }: ReviewSectionProps) {
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function openCreateModal() {
    setEditingReview(null);
    setIsModalOpen(true);
  }

  function openEditModal(review: Review) {
    setEditingReview(review);
    setIsModalOpen(true);
  }

  return (
    <section className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Reviews</h2>
        <button
          type="button"
          onClick={openCreateModal}
          className="rounded bg-zinc-900 px-4 py-2 text-sm text-white hover:bg-zinc-700"
        >
          Add Review
        </button>
      </div>

      {reviews.length === 0 ? (
        <p className="text-sm text-zinc-500">No reviews yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {reviews.map((review) => (
            <li key={review.id} className="rounded border border-zinc-200 p-4">
              <div className="flex items-center justify-between">
                <span className="font-medium">{getScoreLabel(review.score)}</span>
                <span className="text-xs text-zinc-500">
                  {review.author} · {new Date(review.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-700">{review.body}</p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(review)}
                  className="rounded border border-zinc-300 px-3 py-1 text-xs hover:border-zinc-400"
                >
                  Edit
                </button>
                <form action={deleteReviewAction.bind(null, review.id, gameId)}>
                  <button
                    type="submit"
                    className="rounded border border-red-300 px-3 py-1 text-xs text-red-700 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}

      {isModalOpen && (
        <ReviewModal
          gameId={gameId}
          review={editingReview}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
}
