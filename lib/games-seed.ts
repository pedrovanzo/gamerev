import type { Game } from "./games-repo";

export const seedGames: Game[] = [
  {
    id: "1",
    title: "Chrono Trigger",
    genre: "JRPG",
    coverURL: "https://picsum.photos/seed/chrono-trigger/400/600",
    inGameImages: [
      "https://picsum.photos/seed/chrono-trigger-1/800/450",
      "https://picsum.photos/seed/chrono-trigger-2/800/450",
    ],
  },
  {
    id: "2",
    title: "Hollow Knight",
    genre: "Metroidvania",
    coverURL: "https://picsum.photos/seed/hollow-knight/400/600",
    inGameImages: [
      "https://picsum.photos/seed/hollow-knight-1/800/450",
      "https://picsum.photos/seed/hollow-knight-2/800/450",
    ],
  },
  {
    id: "3",
    title: "Outer Wilds",
    genre: "Exploration",
    coverURL: "https://picsum.photos/seed/outer-wilds/400/600",
    inGameImages: [
      "https://picsum.photos/seed/outer-wilds-1/800/450",
      "https://picsum.photos/seed/outer-wilds-2/800/450",
    ],
  },
];
