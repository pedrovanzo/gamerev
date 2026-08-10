"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

export function ThemeToggle() {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="relative"
    >
      <FontAwesomeIcon icon={faSun} className="scale-100 transition-transform dark:scale-0" />
      <FontAwesomeIcon
        icon={faMoon}
        className="absolute scale-0 transition-transform dark:scale-100"
      />
    </Button>
  );
}
