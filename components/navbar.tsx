import Link from "next/link";

export function Navbar() {
  return (
    <nav className="flex items-center gap-6 border-b border-zinc-200 px-6 py-4">
      <Link href="/" className="font-semibold">
        gamerev
      </Link>
      <Link
        href="/games/new"
        className="text-sm text-zinc-600 hover:text-zinc-900"
      >
        Add Game
      </Link>
    </nav>
  );
}
