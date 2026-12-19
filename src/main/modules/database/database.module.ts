import { app } from "electron";
import { DatabaseSync } from "node:sqlite";
import path from "node:path";

const DATABASE_FILE_NAME = "app.db";

export function registerDatabaseModule(): void {
  const database = new DatabaseSync(path.join(app.getPath("userData"), DATABASE_FILE_NAME));
  app.on("will-quit", () => database.close());
}
