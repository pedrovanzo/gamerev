"use server";

import { redirect } from "next/navigation";
import {
  createGame,
  deleteGame,
  updateGame,
  type GamePatch,
  type NewGame,
} from "@/lib/games-repo";

export async function createGameAction(input: NewGame) {
  return createGame(input);
}

export async function updateGameAction(id: string, patch: GamePatch) {
  return updateGame(id, patch);
}

export async function deleteGameAction(id: string) {
  return deleteGame(id);
}

function parseGameForm(formData: FormData): NewGame {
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

export async function createGameFormAction(formData: FormData) {
  const game = await createGameAction(parseGameForm(formData));
  redirect(`/games/${game.id}`);
}

export async function updateGameFormAction(id: string, formData: FormData) {
  await updateGameAction(id, parseGameForm(formData));
  redirect(`/games/${id}`);
}

export async function deleteGameFormAction(id: string) {
  await deleteGameAction(id);
  redirect("/");
}
