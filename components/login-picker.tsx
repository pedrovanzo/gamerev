"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/components/session-context";
import type { User } from "@/lib/users-repo";

const LOGIN_DELAY_MS = 600;

type LoginPickerProps = {
  users: User[];
};

export function LoginPicker({ users }: LoginPickerProps) {
  const [pendingUserId, setPendingUserId] = useState<string | null>(null);
  const { login } = useSession();
  const router = useRouter();

  async function handleSelect(user: User) {
    setPendingUserId(user.id);
    await new Promise((resolve) => setTimeout(resolve, LOGIN_DELAY_MS));
    login(user);
    router.push("/");
  }

  return (
    <ul className="flex w-full max-w-md flex-col gap-3">
      {users.map((user) => (
        <li key={user.id}>
          <button
            type="button"
            onClick={() => handleSelect(user)}
            disabled={pendingUserId !== null}
            className="flex w-full items-center gap-3 rounded border border-zinc-300 px-4 py-3 text-left hover:border-zinc-400 disabled:opacity-50"
          >
            <img src={user.avatarURL} alt="" className="h-10 w-10 rounded-full" />
            <span className="font-medium">{user.name}</span>
            {pendingUserId === user.id && (
              <span className="ml-auto text-xs text-zinc-500">Logging in…</span>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}
