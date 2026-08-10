"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { GameImage } from "@/components/game-image";

type ScreenshotGalleryProps = {
  gameTitle: string;
  images: string[];
};

export function ScreenshotGallery({ gameTitle, images }: ScreenshotGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const isOpen = openIndex !== null;
  const activeIndex = openIndex ?? 0;

  return (
    <>
      <div className="flex flex-row gap-3 overflow-x-auto pb-1">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpenIndex(index)}
            className="shrink-0"
          >
            <GameImage
              src={src}
              alt={`${gameTitle} screenshot ${index + 1}`}
              className="aspect-video h-24 w-auto rounded-md object-cover ring-1 ring-border transition hover:ring-primary/60"
            />
          </button>
        ))}
      </div>

      <Dialog open={isOpen} onOpenChange={(nextOpen) => !nextOpen && setOpenIndex(null)}>
        <DialogContent className="flex max-w-3xl flex-col gap-4 sm:max-w-3xl">
          <DialogTitle className="sr-only">
            {gameTitle} screenshot {activeIndex + 1} of {images.length}
          </DialogTitle>
          <GameImage
            src={images[activeIndex] ?? ""}
            alt={`${gameTitle} screenshot ${activeIndex + 1}`}
            className="aspect-video w-full rounded-md object-cover"
          />
          <div className="flex items-center justify-between">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={activeIndex === 0}
              onClick={() => setOpenIndex((i) => Math.max(0, (i ?? 0) - 1))}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              {activeIndex + 1} / {images.length}
            </span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={activeIndex === images.length - 1}
              onClick={() => setOpenIndex((i) => Math.min(images.length - 1, (i ?? 0) + 1))}
            >
              Next
              <FontAwesomeIcon icon={faChevronRight} />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
