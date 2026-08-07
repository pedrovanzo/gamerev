import { createGame, deleteGame, updateGame } from "@/lib/games-client-store";
import { parseGameForm } from "@/lib/game-form-parse";
import type { GamePatch, NewGame } from "@/lib/games-repo";

// Aliased in for "@/lib/games-actions" under NEXT_PUBLIC_STATIC_EXPORT (see
// next.config.ts) so the static-export bundle never sees the "use server"
// module or its fs-backed dependencies. The mutating components branch on
// STATIC_EXPORT and drive navigation themselves via useRouter, so the
// FormAction variants here are only reachable if something calls them
// directly rather than going through that branch — they still perform the
// mutation, just without the redirect() that only works in a real Server Action.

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
  return createGameAction(parseGameForm(formData));
}

export async function updateGameFormAction(id: string, formData: FormData) {
  return updateGameAction(id, parseGameForm(formData));
}

export async function deleteGameFormAction(id: string) {
  return deleteGameAction(id);
}
