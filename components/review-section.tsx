"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faStar, faTrash, faUser } from "@fortawesome/free-solid-svg-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ReviewModal } from "@/components/review-modal";
import { useSession } from "@/components/session-context";
import { STATIC_EXPORT } from "@/lib/build-flags";
import { createReviewAction, deleteReviewAction, updateReviewAction } from "@/lib/reviews-actions";
import { createReview, deleteReview, updateReview } from "@/lib/reviews-client-store";
import { parseReviewForm, parseReviewPatch } from "@/lib/review-form-parse";
import { canModifyReview, getScoreLabel, type Review } from "@/lib/review-helpers";
import type { User } from "@/lib/users-repo";

type ReviewSectionProps = {
  gameId: string;
  reviews: Review[];
  users: User[];
};

export function ReviewSection(props: ReviewSectionProps) {
  return STATIC_EXPORT ? <ReviewSectionStatic {...props} /> : <ReviewSectionServer {...props} />;
}

function getAuthor(review: Review, users: User[]): User | undefined {
  if (review.userId === null) return undefined;
  return users.find((user) => user.id === review.userId);
}

function getAuthorLabel(review: Review, users: User[]): string {
  if (review.userId === null) return review.anonymousHandle ?? "Anonymous";
  return getAuthor(review, users)?.name ?? "Unknown User";
}

function ReviewSectionServer({ gameId, reviews, users }: ReviewSectionProps) {
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { currentUser } = useSession();
  const currentUserId = currentUser?.id ?? null;

  function openCreateModal() {
    setEditingReview(null);
    setIsModalOpen(true);
  }

  function openEditModal(review: Review) {
    setEditingReview(review);
    setIsModalOpen(true);
  }

  async function handleReviewSubmit(formData: FormData, review: Review | null) {
    if (review) {
      await updateReviewAction(review.id, gameId, currentUserId, formData);
    } else {
      await createReviewAction(gameId, currentUserId, formData);
    }
  }

  return (
    <section className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Reviews</h2>
        <Button type="button" size="sm" onClick={openCreateModal}>
          <FontAwesomeIcon icon={faPlus} />
          Add Review
        </Button>
      </div>

      {reviews.length === 0 ? (
        <p className="text-sm text-muted-foreground">No reviews yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {reviews.map((review) => {
            const author = getAuthor(review, users);
            return (
              <li key={review.id}>
                <Card>
                  <CardContent className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        {author && <AvatarImage src={author.avatarURL} alt="" />}
                        <AvatarFallback>
                          <FontAwesomeIcon icon={faUser} />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-1 flex-col">
                        <span className="flex items-center gap-1.5 font-medium">
                          <FontAwesomeIcon icon={faStar} className="text-muted-foreground" />
                          {getScoreLabel(review.score)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {getAuthorLabel(review, users)} ·{" "}
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm">{review.body}</p>
                    {canModifyReview(review, currentUserId) && (
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          aria-label="Edit review"
                          onClick={() => openEditModal(review)}
                        >
                          <FontAwesomeIcon icon={faPencil} />
                        </Button>
                        <form action={deleteReviewAction.bind(null, review.id, gameId, currentUserId)}>
                          <Button
                            type="submit"
                            variant="destructive"
                            size="icon-sm"
                            aria-label="Delete review"
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </Button>
                        </form>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <ReviewModal
        review={editingReview}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleReviewSubmit}
      />
    </section>
  );
}

function ReviewSectionStatic({ gameId, reviews: initialReviews, users }: ReviewSectionProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { currentUser } = useSession();
  const currentUserId = currentUser?.id ?? null;

  function openCreateModal() {
    setEditingReview(null);
    setIsModalOpen(true);
  }

  function openEditModal(review: Review) {
    setEditingReview(review);
    setIsModalOpen(true);
  }

  function handleReviewSubmit(formData: FormData, review: Review | null) {
    if (review) {
      const updated = updateReview(review.id, parseReviewPatch(formData));
      if (updated) {
        setReviews((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      }
    } else {
      const created = createReview(parseReviewForm(gameId, currentUserId, formData));
      setReviews((prev) => [...prev, created]);
    }
  }

  function handleDeleteReview(reviewId: string) {
    deleteReview(reviewId);
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));
  }

  return (
    <section className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Reviews</h2>
        <Button type="button" size="sm" onClick={openCreateModal}>
          <FontAwesomeIcon icon={faPlus} />
          Add Review
        </Button>
      </div>

      {reviews.length === 0 ? (
        <p className="text-sm text-muted-foreground">No reviews yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {reviews.map((review) => {
            const author = getAuthor(review, users);
            return (
              <li key={review.id}>
                <Card>
                  <CardContent className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        {author && <AvatarImage src={author.avatarURL} alt="" />}
                        <AvatarFallback>
                          <FontAwesomeIcon icon={faUser} />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-1 flex-col">
                        <span className="flex items-center gap-1.5 font-medium">
                          <FontAwesomeIcon icon={faStar} className="text-muted-foreground" />
                          {getScoreLabel(review.score)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {getAuthorLabel(review, users)} ·{" "}
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm">{review.body}</p>
                    {canModifyReview(review, currentUserId) && (
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon-sm"
                          aria-label="Edit review"
                          onClick={() => openEditModal(review)}
                        >
                          <FontAwesomeIcon icon={faPencil} />
                        </Button>
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon-sm"
                          aria-label="Delete review"
                          onClick={() => handleDeleteReview(review.id)}
                        >
                          <FontAwesomeIcon icon={faTrash} />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <ReviewModal
        review={editingReview}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleReviewSubmit}
      />
    </section>
  );
}
