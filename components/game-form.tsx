"use client";

import { useState } from "react";

type GameFormValues = {
  title: string;
  genre: string;
  coverURL: string;
  inGameImages: string[];
};

type GameFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  defaultValues?: GameFormValues;
  submitLabel: string;
};

type ImageRow = { key: string; value: string };

export function GameForm({ action, defaultValues, submitLabel }: GameFormProps) {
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

  return (
    <form action={action} className="flex w-full max-w-md flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Title</span>
        <input
          type="text"
          name="title"
          defaultValue={defaultValues?.title}
          required
          className="rounded border border-zinc-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Genre</span>
        <input
          type="text"
          name="genre"
          defaultValue={defaultValues?.genre}
          required
          className="rounded border border-zinc-300 px-3 py-2"
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Cover image URL</span>
        <input
          type="url"
          name="coverURL"
          defaultValue={defaultValues?.coverURL}
          required
          className="rounded border border-zinc-300 px-3 py-2"
        />
      </label>

      <div className="flex flex-col gap-2">
        <span className="text-sm font-medium">In-game images</span>
        {imageRows.map((row, index) => (
          <div key={row.key} className="flex gap-2">
            <input
              type="url"
              name="inGameImages"
              defaultValue={row.value}
              required
              className="flex-1 rounded border border-zinc-300 px-3 py-2"
            />
            <button
              type="button"
              onClick={() =>
                setImageRows((rows) => rows.filter((_, i) => i !== index))
              }
              disabled={imageRows.length === 1}
              className="rounded border border-zinc-300 px-3 py-2 text-sm disabled:opacity-40"
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            setImageRows((rows) => [
              ...rows,
              { key: crypto.randomUUID(), value: "" },
            ])
          }
          className="self-start rounded border border-zinc-300 px-3 py-2 text-sm hover:border-zinc-400"
        >
          Add image
        </button>
      </div>

      <button
        type="submit"
        className="rounded bg-zinc-900 px-4 py-2 text-white hover:bg-zinc-700"
      >
        {submitLabel}
      </button>
    </form>
  );
}
