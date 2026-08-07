"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightFromBracket, faRightToBracket } from "@fortawesome/free-solid-svg-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "@/components/session-context";

export function NavbarSession() {
  const { currentUser, logout } = useSession();

  if (!currentUser) {
    return (
      <Button variant="ghost" size="sm" asChild>
        <Link href="/login">
          <FontAwesomeIcon icon={faRightToBracket} />
          Log in
        </Link>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <Avatar size="sm">
            <AvatarImage src={currentUser.avatarURL} alt="" />
            <AvatarFallback>{currentUser.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
          {currentUser.name}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{currentUser.name}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={logout}>
          <FontAwesomeIcon icon={faRightFromBracket} />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
