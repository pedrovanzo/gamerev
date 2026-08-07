"use server";

import { redirect } from "next/navigation";
import {
  createGame,
  deleteGame,
  updateGame,
  type GamePatch,
  type NewGame,
} from "@/lib/games-repo";
import { parseGameForm } from "@/lib/game-form-parse";

export async function createGameAction(input: NewGame) {
  return createGame(input);
}

export async function updateGameAction(id: string, patch: GamePatch) {
  return updateGame(id, patch);
}

export async function deleteGameAction(id: string) {
  return deleteGame(id);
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
