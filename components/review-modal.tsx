"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";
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
import { generateReview } from "@/lib/review-generator";
import { SCORE_LABELS, type Review } from "@/lib/review-helpers";

type ReviewModalProps = {
  review: Review | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: FormData, review: Review | null) => void | Promise<void>;
};

type ReviewFormFieldsProps = {
  review: Review | null;
  onSubmit: (formData: FormData) => void | Promise<void>;
  onCancel: () => void;
};

// Rendered inside DialogContent, which Radix unmounts while the dialog is closed —
// so this component's state re-initializes from `review` fresh on every open.
function ReviewFormFields({ review, onSubmit, onCancel }: ReviewFormFieldsProps) {
  const [score, setScore] = useState(String(review?.score ?? 3));
  const [body, setBody] = useState(review?.body ?? "");

  function handleGenerate() {
    const generated = generateReview();
    setScore(String(generated.score));
    setBody(generated.body);
  }

  return (
    <form action={onSubmit} className="flex flex-col gap-4">
      {!review && (
        <Button type="button" variant="outline" size="sm" className="self-start" onClick={handleGenerate}>
          <FontAwesomeIcon icon={faWandMagicSparkles} />
          Generate
        </Button>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="score">Score</Label>
        <Select name="score" value={score} onValueChange={setScore} required>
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
        <Textarea
          id="body"
          name="body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          required
          rows={4}
        />
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">{review ? "Save Changes" : "Add Review"}</Button>
      </DialogFooter>
    </form>
  );
}

export function ReviewModal({ review, open, onClose, onSubmit }: ReviewModalProps) {
  async function handleSubmit(formData: FormData) {
    await onSubmit(formData, review);
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{review ? "Edit Review" : "Add Review"}</DialogTitle>
        </DialogHeader>
        <ReviewFormFields review={review} onSubmit={handleSubmit} onCancel={onClose} />
      </DialogContent>
    </Dialog>
  );
}
