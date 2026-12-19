import { DatabaseSync } from "node:sqlite";

export function openDatabase(filePath: string): DatabaseSync {
  if (!filePath) throw new Error("database file path is required");
  return new DatabaseSync(filePath);
}

export function getSqliteVersion(database: DatabaseSync): string {
  const row = database.prepare("SELECT sqlite_version() AS version").get();
  if (typeof row?.version !== "string") throw new Error("could not read SQLite version");
  return row.version;
}
