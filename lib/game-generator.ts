import { GENRES, type Genre } from "./genres";
import { seedGames } from "./games-seed";
import type { NewGame } from "./games-repo";

const TITLE_PREFIXES = [
  "Shadow",
  "Crimson",
  "Eternal",
  "Frozen",
  "Silent",
  "Broken",
  "Ashen",
  "Radiant",
  "Forgotten",
  "Iron",
  "Twilight",
  "Rogue",
  "Emerald",
  "Savage",
  "Hollow",
  "Blazing",
  "Northern",
  "Lost",
  "Golden",
  "Wandering",
] as const;

const TITLE_SUFFIXES = [
  "Horizon",
  "Kingdom",
  "Legacy",
  "Uprising",
  "Chronicles",
  "Depths",
  "Frontier",
  "Requiem",
  "Odyssey",
  "Vanguard",
  "Ascension",
  "Reckoning",
  "Sanctum",
  "Nexus",
  "Dominion",
  "Expedition",
  "Covenant",
  "Paragon",
  "Wasteland",
  "Genesis",
] as const;

const MAX_TITLE_ATTEMPTS = 200;

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function buildTitleCandidate(): string {
  return `${pickRandom(TITLE_PREFIXES)} ${pickRandom(TITLE_SUFFIXES)}`;
}

export function generateGameTitle(existingTitles: string[]): string {
  const existing = new Set(existingTitles.map((title) => title.toLowerCase()));

  for (let attempt = 0; attempt < MAX_TITLE_ATTEMPTS; attempt += 1) {
    const candidate = attempt === 0 ? buildTitleCandidate() : `${buildTitleCandidate()} ${attempt + 1}`;
    if (!existing.has(candidate.toLowerCase())) {
      return candidate;
    }
  }

  return `${buildTitleCandidate()} ${crypto.randomUUID().slice(0, 8)}`;
}

function pickPlaceholderImages(genre: Genre): { coverURL: string; inGameImages: string[] } {
  const genrePool = seedGames.filter((game) => game.genre === genre);
  const source = pickRandom(genrePool.length > 0 ? genrePool : seedGames);
  return { coverURL: source.coverURL, inGameImages: [source.inGameImages[0]] };
}

export function generateGame(existingTitles: string[]): NewGame {
  const genre = pickRandom(GENRES);
  const title = generateGameTitle(existingTitles);
  const { coverURL, inGameImages } = pickPlaceholderImages(genre);

  return { title, genre, coverURL, inGameImages };
}
