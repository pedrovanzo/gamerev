"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTrash, faWandMagicSparkles } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STATIC_EXPORT } from "@/lib/build-flags";
import { generateGame } from "@/lib/game-generator";
import { parseGameForm } from "@/lib/game-form-parse";
import { createGame, listGames, updateGame } from "@/lib/games-client-store";
import { GENRES } from "@/lib/genres";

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
  existingTitles?: string[];
};

type ImageRow = { key: string; value: string };

export function GameForm({
  action,
  gameId,
  defaultValues,
  submitLabel,
  existingTitles,
}: GameFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(defaultValues?.title ?? "");
  const [genre, setGenre] = useState(defaultValues?.genre ?? "");
  const [coverURL, setCoverURL] = useState(defaultValues?.coverURL ?? "");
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

  function handleGenerate() {
    const currentTitles = STATIC_EXPORT
      ? listGames().map((game) => game.title)
      : existingTitles ?? [];
    const generated = generateGame(currentTitles);

    setTitle(generated.title);
    setGenre(generated.genre);
    setCoverURL(generated.coverURL);
    setImageRows(
      generated.inGameImages.map((value, index) => ({
        key: String(index),
        value,
      })),
    );
  }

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
      {!gameId && (
        <Button type="button" variant="outline" size="sm" className="self-start" onClick={handleGenerate}>
          <FontAwesomeIcon icon={faWandMagicSparkles} />
          Generate
        </Button>
      )}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          type="text"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="genre">Genre</Label>
        <Select name="genre" value={genre} onValueChange={setGenre} required>
          <SelectTrigger id="genre" className="w-full">
            <SelectValue placeholder="Select a genre" />
          </SelectTrigger>
          <SelectContent>
            {GENRES.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="coverURL">Cover image URL</Label>
        <Input
          id="coverURL"
          type="url"
          name="coverURL"
          value={coverURL}
          onChange={(event) => setCoverURL(event.target.value)}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>In-game images</Label>
        {imageRows.map((row, index) => (
          <div key={row.key} className="flex gap-2">
            <Input
              type="url"
              name="inGameImages"
              value={row.value}
              onChange={(event) =>
                setImageRows((rows) =>
                  rows.map((r, i) => (i === index ? { ...r, value: event.target.value } : r)),
                )
              }
              required
            />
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
