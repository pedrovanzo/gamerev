export const GENRES = [
  "Action",
  "RPG",
  "Platformer",
  "Puzzle",
  "Strategy",
  "Simulation",
  "Shooter",
  "Adventure",
  "Horror",
  "Sports",
  "Racing",
  "Fighting",
  "Roguelike",
  "Sandbox",
] as const;

export type Genre = (typeof GENRES)[number];
