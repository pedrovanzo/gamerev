import type { Game } from "./games-repo";
import type { Genre } from "./genres";

type SeedGameInput = {
  title: string;
  genre: Genre;
  /** Steam app id — used to derive real, stable cover/screenshot URLs from Steam's CDN. */
  steamAppId: string;
};

function steamAsset(appId: string, asset: string): string {
  return `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/${asset}`;
}

const SEED_GAME_INPUTS: SeedGameInput[] = [
  { title: "Devil May Cry 5", genre: "Action", steamAppId: "601150" },
  { title: "Sekiro: Shadows Die Twice", genre: "Action", steamAppId: "814380" },
  { title: "God of War", genre: "Action", steamAppId: "1593500" },
  { title: "DOOM Eternal", genre: "Action", steamAppId: "782330" },
  { title: "Grand Theft Auto V", genre: "Action", steamAppId: "271590" },
  { title: "Chrono Trigger", genre: "RPG", steamAppId: "613830" },
  { title: "The Witcher 3: Wild Hunt", genre: "RPG", steamAppId: "292030" },
  { title: "Baldur's Gate 3", genre: "RPG", steamAppId: "1086940" },
  { title: "Disco Elysium", genre: "RPG", steamAppId: "632470" },
  { title: "Hollow Knight", genre: "Platformer", steamAppId: "367520" },
  { title: "Celeste", genre: "Platformer", steamAppId: "504230" },
  { title: "Super Meat Boy", genre: "Platformer", steamAppId: "40800" },
  { title: "Portal 2", genre: "Puzzle", steamAppId: "620" },
  { title: "The Witness", genre: "Puzzle", steamAppId: "210970" },
  { title: "Baba Is You", genre: "Puzzle", steamAppId: "736260" },
  { title: "Sid Meier's Civilization VI", genre: "Strategy", steamAppId: "289070" },
  { title: "Age of Empires II: Definitive Edition", genre: "Strategy", steamAppId: "813780" },
  { title: "XCOM 2", genre: "Strategy", steamAppId: "268500" },
  { title: "Total War: WARHAMMER III", genre: "Strategy", steamAppId: "1142710" },
  { title: "Stardew Valley", genre: "Simulation", steamAppId: "413150" },
  { title: "Cities: Skylines", genre: "Simulation", steamAppId: "255710" },
  { title: "The Sims 4", genre: "Simulation", steamAppId: "1222670" },
  { title: "Microsoft Flight Simulator", genre: "Simulation", steamAppId: "1250410" },
  { title: "Counter-Strike 2", genre: "Shooter", steamAppId: "730" },
  { title: "Half-Life 2", genre: "Shooter", steamAppId: "220" },
  { title: "Left 4 Dead 2", genre: "Shooter", steamAppId: "550" },
  { title: "Titanfall 2", genre: "Shooter", steamAppId: "1237970" },
  { title: "Outer Wilds", genre: "Adventure", steamAppId: "753640" },
  { title: "Firewatch", genre: "Adventure", steamAppId: "383870" },
  { title: "Life is Strange", genre: "Adventure", steamAppId: "319630" },
  { title: "What Remains of Edith Finch", genre: "Adventure", steamAppId: "501300" },
  { title: "Enigma of Fear", genre: "Horror", steamAppId: "1507580" },
  { title: "Resident Evil 2", genre: "Horror", steamAppId: "883710" },
  { title: "Dead Space", genre: "Horror", steamAppId: "1693980" },
  { title: "Amnesia: The Dark Descent", genre: "Horror", steamAppId: "57300" },
  { title: "Rocket League", genre: "Sports", steamAppId: "252950" },
  { title: "PGA Tour 2K23", genre: "Sports", steamAppId: "1588010" },
  { title: "Tony Hawk's Pro Skater 1 + 2", genre: "Sports", steamAppId: "2395210" },
  { title: "Forza Horizon 5", genre: "Racing", steamAppId: "1551360" },
  { title: "Need for Speed Heat", genre: "Racing", steamAppId: "1222680" },
  { title: "DiRT Rally 2.0", genre: "Racing", steamAppId: "690790" },
  { title: "Street Fighter 6", genre: "Fighting", steamAppId: "1364780" },
  { title: "Mortal Kombat 11", genre: "Fighting", steamAppId: "976310" },
  { title: "Tekken 7", genre: "Fighting", steamAppId: "389730" },
  { title: "Hades", genre: "Roguelike", steamAppId: "1145360" },
  { title: "Dead Cells", genre: "Roguelike", steamAppId: "588650" },
  { title: "Slay the Spire", genre: "Roguelike", steamAppId: "646570" },
  { title: "Terraria", genre: "Sandbox", steamAppId: "105600" },
  { title: "Garry's Mod", genre: "Sandbox", steamAppId: "4000" },
  { title: "Satisfactory", genre: "Sandbox", steamAppId: "526870" },
];

export const seedGames: Game[] = SEED_GAME_INPUTS.map((input, index) => ({
  id: String(index + 1),
  title: input.title,
  genre: input.genre,
  coverURL: steamAsset(input.steamAppId, "library_600x900.jpg"),
  inGameImages: [
    steamAsset(input.steamAppId, "header.jpg"),
    steamAsset(input.steamAppId, "library_hero.jpg"),
    steamAsset(input.steamAppId, "capsule_616x353.jpg"),
  ],
}));
