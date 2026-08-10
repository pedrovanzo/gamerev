import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGamepad, faPlus } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { NavbarSession } from "@/components/navbar-session";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-10 flex items-center gap-6 border-b border-border bg-background/95 px-6 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
        <FontAwesomeIcon icon={faGamepad} className="text-primary" />
        gamerev
      </Link>
      <Button variant="outline" size="sm" asChild>
        <Link href="/games/new">
          <FontAwesomeIcon icon={faPlus} />
          Add Game
        </Link>
      </Button>
      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <NavbarSession />
      </div>
    </nav>
  );
}
