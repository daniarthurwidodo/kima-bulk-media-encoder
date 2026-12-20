import { app, ipcMain, type IpcMainInvokeEvent } from "electron";
import path from "node:path";
import pino, { type Logger } from "pino";

const LOG_FOLDER = "logs";
const LOG_FILE_NAME = "error.log";

let logger: Logger | null = null;

// ponytail: errors and warnings only, no rotation; add pino-roll if the file ever grows large.
export function getLogger(): Logger {
  logger ??= pino(
    { level: "warn" },
    pino.destination({
      dest: path.join(app.getPath("userData"), LOG_FOLDER, LOG_FILE_NAME),
      mkdir: true,
      sync: true, // nothing is lost if the app dies right after an error
    }),
  );
  return logger;
}

export function handleLogged<Args extends unknown[]>(
  channel: string,
  listener: (event: IpcMainInvokeEvent, ...args: Args) => unknown,
): void {
  ipcMain.handle(channel, async (event, ...args) => {
    try {
      return await listener(event, ...(args as Args));
    } catch (error) {
      getLogger().error({ err: error, channel }, "request failed");
      throw error;
    }
  });
}

export function registerLoggerModule(): void {
  // The monitor records the crash without changing how Electron handles it.
  process.on("uncaughtExceptionMonitor", (error) => getLogger().error({ err: error }, "uncaught"));
  process.on("unhandledRejection", (error) => getLogger().error({ err: error }, "unhandled"));
}
