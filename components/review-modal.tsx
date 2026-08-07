"use client";

import { useSession } from "@/components/session-context";
import { createReviewAction, updateReviewAction } from "@/lib/reviews-actions";
import { SCORE_LABELS, type Review } from "@/lib/reviews-repo";

type ReviewModalProps = {
  gameId: string;
  review: Review | null;
  onClose: () => void;
};

export function ReviewModal({ gameId, review, onClose }: ReviewModalProps) {
  const { currentUser } = useSession();
  const currentUserId = currentUser?.id ?? null;

  async function handleSubmit(formData: FormData) {
    if (review) {
      await updateReviewAction(review.id, gameId, currentUserId, formData);
    } else {
      await createReviewAction(gameId, currentUserId, formData);
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold">
          {review ? "Edit Review" : "Add Review"}
        </h3>
        <form action={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Score</span>
            <select
              name="score"
              defaultValue={review?.score ?? 3}
              required
              className="rounded border border-zinc-300 px-3 py-2"
            >
              {Object.entries(SCORE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {value} - {label}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">Review</span>
            <textarea
              name="body"
              defaultValue={review?.body}
              required
              rows={4}
              className="rounded border border-zinc-300 px-3 py-2"
            />
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-zinc-300 px-4 py-2 text-sm hover:border-zinc-400"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-zinc-900 px-4 py-2 text-sm text-white hover:bg-zinc-700"
            >
              {review ? "Save Changes" : "Add Review"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
