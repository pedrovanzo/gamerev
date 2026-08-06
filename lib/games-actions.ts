"use server";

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
