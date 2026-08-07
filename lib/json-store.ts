import fs from "node:fs";
import path from "node:path";

function getDataDir(): string {
  return process.env.GAMEREV_DATA_DIR ?? path.join(process.cwd(), "data");
}

export function readEntities<T>(filename: string, seed: T[]): T[] {
  const filePath = path.join(getDataDir(), filename);

  if (!fs.existsSync(filePath)) {
    writeEntities(filename, seed);
    return seed.map((item) => ({ ...item }));
  }

  return JSON.parse(fs.readFileSync(filePath, "utf-8")) as T[];
}

export function writeEntities<T>(filename: string, data: T[]): void {
  const dir = getDataDir();
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, filename), JSON.stringify(data, null, 2));
}
