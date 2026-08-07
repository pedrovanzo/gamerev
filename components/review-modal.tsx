"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSession } from "@/components/session-context";
import { createReviewAction, updateReviewAction } from "@/lib/reviews-actions";
import { SCORE_LABELS, type Review } from "@/lib/review-helpers";

type ReviewModalProps = {
  gameId: string;
  review: Review | null;
  open: boolean;
  onClose: () => void;
};

export function ReviewModal({ gameId, review, open, onClose }: ReviewModalProps) {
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
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{review ? "Edit Review" : "Add Review"}</DialogTitle>
        </DialogHeader>
        <form action={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="score">Score</Label>
            <Select name="score" defaultValue={String(review?.score ?? 3)} required>
              <SelectTrigger id="score" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(SCORE_LABELS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    <FontAwesomeIcon icon={faStar} />
                    {value} - {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <Label htmlFor="body">Review</Label>
            <Textarea id="body" name="body" defaultValue={review?.body} required rows={4} />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{review ? "Save Changes" : "Add Review"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
