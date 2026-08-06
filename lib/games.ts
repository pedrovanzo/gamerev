export type Game = {
  id: string;
  title: string;
};

export const games: Game[] = [
  { id: "1", title: "Chrono Trigger" },
  { id: "2", title: "Hollow Knight" },
  { id: "3", title: "Outer Wilds" },
];

export function getGameById(id: string): Game | undefined {
  return games.find((game) => game.id === id);
}
