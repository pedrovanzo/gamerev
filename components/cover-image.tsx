import { cn } from "@/lib/utils";
import { GameImage } from "@/components/game-image";

type CoverImageProps = {
  src: string;
  alt: string;
  className?: string;
};

// The outer container owns the ring and the larger radius; the inner image
// gets a slightly smaller radius so the two corners nest concentrically
// instead of both sharing one radius (which leaves a visible seam).
export function CoverImage({ src, alt, className }: CoverImageProps) {
  return (
    <div className={cn("shrink-0 overflow-hidden rounded-lg p-0.5 ring-1 ring-border", className)}>
      <GameImage src={src} alt={alt} className="h-full w-full rounded-md object-cover" />
    </div>
  );
}
