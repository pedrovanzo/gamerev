import type { NewGame } from "./games-repo";

export function parseGameForm(formData: FormData): NewGame {
  return {
    title: String(formData.get("title") ?? ""),
    genre: String(formData.get("genre") ?? ""),
    coverURL: String(formData.get("coverURL") ?? ""),
    inGameImages: formData
      .getAll("inGameImages")
      .map((value) => String(value).trim())
      .filter((value) => value.length > 0),
  };
}
