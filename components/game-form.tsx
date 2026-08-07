"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { STATIC_EXPORT } from "@/lib/build-flags";
import { parseGameForm } from "@/lib/game-form-parse";
import { createGame, updateGame } from "@/lib/games-client-store";

type GameFormValues = {
  title: string;
  genre: string;
  coverURL: string;
  inGameImages: string[];
};

type GameFormProps = {
  action?: (formData: FormData) => void | Promise<void>;
  gameId?: string;
  defaultValues?: GameFormValues;
  submitLabel: string;
};

type ImageRow = { key: string; value: string };

export function GameForm({ action, gameId, defaultValues, submitLabel }: GameFormProps) {
  const router = useRouter();
  const [imageRows, setImageRows] = useState<ImageRow[]>(() => {
    const initialValues =
      defaultValues && defaultValues.inGameImages.length > 0
        ? defaultValues.inGameImages
        : [""];
    return initialValues.map((value, index) => ({
      key: String(index),
      value,
    }));
  });

  async function handleSubmit(formData: FormData) {
    if (!STATIC_EXPORT) {
      await action?.(formData);
      return;
    }

    const input = parseGameForm(formData);
    if (gameId) {
      updateGame(gameId, input);
      router.push(`/games/${gameId}`);
    } else {
      const game = createGame(input);
      router.push(`/games/${game.id}`);
    }
  }

  return (
    <form action={handleSubmit} className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input id="title" type="text" name="title" defaultValue={defaultValues?.title} required />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="genre">Genre</Label>
        <Input id="genre" type="text" name="genre" defaultValue={defaultValues?.genre} required />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="coverURL">Cover image URL</Label>
        <Input
          id="coverURL"
          type="url"
          name="coverURL"
          defaultValue={defaultValues?.coverURL}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>In-game images</Label>
        {imageRows.map((row, index) => (
          <div key={row.key} className="flex gap-2">
            <Input type="url" name="inGameImages" defaultValue={row.value} required />
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Remove image"
              onClick={() =>
                setImageRows((rows) => rows.filter((_, i) => i !== index))
              }
              disabled={imageRows.length === 1}
            >
              <FontAwesomeIcon icon={faTrash} />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="self-start"
          onClick={() =>
            setImageRows((rows) => [
              ...rows,
              { key: crypto.randomUUID(), value: "" },
            ])
          }
        >
          <FontAwesomeIcon icon={faPlus} />
          Add image
        </Button>
      </div>

      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
