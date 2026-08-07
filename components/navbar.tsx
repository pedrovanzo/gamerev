import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { NavbarSession } from "@/components/navbar-session";

export function Navbar() {
  return (
    <nav className="flex items-center gap-6 border-b border-border px-6 py-4">
      <Link href="/" className="font-semibold">
        gamerev
      </Link>
      <Button variant="ghost" size="sm" asChild>
        <Link href="/games/new">
          <FontAwesomeIcon icon={faPlus} />
          Add Game
        </Link>
      </Button>
      <div className="ml-auto">
        <NavbarSession />
      </div>
    </nav>
  );
}
