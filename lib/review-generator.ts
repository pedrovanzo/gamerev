export const REVIEW_BODY_TEMPLATES: Record<number, string[]> = {
  1: [
    "Regretted this purchase almost immediately. Constant crashes and nothing fun to show for the time spent.",
    "Broken on release and never got better. Can't recommend this to anyone.",
    "Frustrating from start to finish. The core mechanics just don't work.",
  ],
  2: [
    "Some interesting ideas here, but the execution drags it down. More annoying than enjoyable.",
    "Kept waiting for it to click and it never did. A lot of rough edges.",
    "Below what I expected. A few good moments buried under a lot of tedium.",
  ],
  3: [
    "Decent way to pass the time, but nothing that really stands out. Take it or leave it.",
    "Has its ups and downs. Worth a look if it's on sale, not before.",
    "Neither great nor terrible. A perfectly average experience.",
  ],
  4: [
    "Really enjoyed my time with this. A few minor gripes, but the good far outweighs the bad.",
    "Solid gameplay and a good sense of style. Happy to recommend it.",
    "Consistently fun with only small missteps. Glad I picked this up.",
  ],
  5: [
    "Couldn't put it down. Every part of this is polished and it's easily one of my favorites.",
    "An outstanding experience from beginning to end. Exceeded every expectation.",
    "Everything about this clicked for me. Can't recommend it highly enough.",
  ],
};

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateReview(): { score: number; body: string } {
  const score = Math.floor(Math.random() * 5) + 1;
  const body = pickRandom(REVIEW_BODY_TEMPLATES[score]);
  return { score, body };
}
