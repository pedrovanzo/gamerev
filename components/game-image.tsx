"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type GameImageProps = {
  src: string;
  alt: string;
  className?: string;
};

// A hand-drawn "blob" shape stands in for the broken-image icon when a Game
// image URL fails to load (e.g. an image host blocked by a network proxy).
function ImageFallback({ alt, className }: { alt: string; className?: string }) {
  return (
    <svg
      role="img"
      aria-label={alt}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={cn("overflow-hidden bg-muted", className)}
    >
      <path
        d="M50 12c14 0 19 11 29 15s17 16 12 29-17 15-20 27-13 17-25 17-20-9-28-16S5 68 10 54s18-14 21-26S37 12 50 12z"
        className="fill-muted-foreground/40"
      />
    </svg>
  );
}

export function GameImage({ src, alt, className }: GameImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <ImageFallback alt={alt} className={className} />;
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
