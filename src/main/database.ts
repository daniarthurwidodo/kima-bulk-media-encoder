import { DatabaseSync } from "node:sqlite";

export function openDatabase(filePath: string): DatabaseSync {
  if (!filePath) throw new Error("database file path is required");
  return new DatabaseSync(filePath);
}
