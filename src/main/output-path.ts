import { existsSync } from "node:fs";
import path from "node:path";

export function freeOutputPath(inputPath: string, folder: string, extension: string): string {
  const baseName = path.parse(inputPath).name;
  let candidate = path.join(folder, `${baseName}.${extension}`);
  for (let copy = 1; existsSync(candidate); copy++) {
    candidate = path.join(folder, `${baseName} (${copy}).${extension}`);
  }
  return candidate;
}
