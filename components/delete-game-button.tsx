"use client";

import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { STATIC_EXPORT } from "@/lib/build-flags";
import { deleteGame } from "@/lib/games-client-store";
import { deleteGameFormAction } from "@/lib/games-actions";

type DeleteGameButtonProps = {
  gameId: string;
};

export function DeleteGameButton({ gameId }: DeleteGameButtonProps) {
  const router = useRouter();

  async function handleDelete() {
    if (STATIC_EXPORT) {
      deleteGame(gameId);
      router.push("/");
      return;
    }

    await deleteGameFormAction(gameId);
  }

  return (
    <form action={handleDelete}>
      <Button type="submit" variant="destructive">
        <FontAwesomeIcon icon={faTrash} />
        Delete
      </Button>
    </form>
  );
}
