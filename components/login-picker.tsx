"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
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
      {users.map((user) => {
        const isPending = pendingUserId === user.id;
        return (
          <li key={user.id}>
            <Card>
              <CardContent className="flex items-center gap-3">
                {isPending ? (
                  <>
                    <Skeleton className="size-10 rounded-full" />
                    <div className="flex flex-1 flex-col gap-1.5">
                      <Skeleton className="h-4 w-28" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </>
                ) : (
                  <>
                    <Avatar size="lg">
                      <AvatarImage src={user.avatarURL} alt="" />
                      <AvatarFallback>{user.name.slice(0, 1)}</AvatarFallback>
                    </Avatar>
                    <span className="flex-1 font-medium">{user.name}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleSelect(user)}
                      disabled={pendingUserId !== null}
                    >
                      Log in
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
