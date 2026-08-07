export type Game = {
  id: string;
  title: string;
  genre: string;
  coverURL: string;
  inGameImages: string[];
};

export type NewGame = Omit<Game, "id">;
export type GamePatch = Partial<NewGame>;

const seedGames: Game[] = [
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

const games: Game[] = seedGames.map((game) => ({ ...game }));
let nextId = games.length + 1;

export function listGames(): Game[] {
  return [...games];
}

export function getGameById(id: string): Game | undefined {
  return games.find((game) => game.id === id);
}

export function createGame(input: NewGame): Game {
  const game: Game = { id: String(nextId++), ...input };
  games.push(game);
  return game;
}

export function updateGame(id: string, patch: GamePatch): Game | undefined {
  const index = games.findIndex((game) => game.id === id);
  if (index === -1) return undefined;

  const updated = { ...games[index], ...patch };
  games[index] = updated;
  return updated;
}

export function deleteGame(id: string): boolean {
  const index = games.findIndex((game) => game.id === id);
  if (index === -1) return false;

  games.splice(index, 1);
  return true;
}
