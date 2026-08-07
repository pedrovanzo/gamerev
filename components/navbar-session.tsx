"use client";

import Link from "next/link";
import { useSession } from "@/components/session-context";

export function NavbarSession() {
  const { currentUser, logout } = useSession();

  if (!currentUser) {
    return (
      <Link href="/login" className="text-sm text-zinc-600 hover:text-zinc-900">
        Log in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <img
        src={currentUser.avatarURL}
        alt=""
        className="h-6 w-6 rounded-full"
      />
      <span className="text-sm font-medium">{currentUser.name}</span>
      <button
        type="button"
        onClick={logout}
        className="text-sm text-zinc-600 hover:text-zinc-900"
      >
        Log out
      </button>
    </div>
  );
}
