import { app, BrowserWindow, dialog, ipcMain } from "electron";
import path from "node:path";
import { IPC_CHANNELS, type SystemStatus } from "../shared/system-status";
import { getSqliteVersion, openDatabase } from "./database";
import { countEncoders } from "./ffmpeg";

const DATABASE_FILE_NAME = "app.db";
const WINDOW_SIZE = { width: 1000, height: 700 };

async function createWindow(): Promise<void> {
  const window = new BrowserWindow({
    ...WINDOW_SIZE,
    webPreferences: { preload: path.join(__dirname, "../preload/index.js") },
  });
  const devServerUrl = process.env.ELECTRON_RENDERER_URL;
  if (devServerUrl) return window.loadURL(devServerUrl);
  return window.loadFile(path.join(__dirname, "../renderer/index.html"));
}

async function start(): Promise<void> {
  try {
    await app.whenReady();
    const database = openDatabase(path.join(app.getPath("userData"), DATABASE_FILE_NAME));
    app.on("will-quit", () => database.close());
    ipcMain.handle(IPC_CHANNELS.SYSTEM_STATUS, async (): Promise<SystemStatus> => ({
      sqliteVersion: getSqliteVersion(database),
      ffmpegEncoderCount: await countEncoders(),
    }));
    await createWindow();
  } catch (error) {
    dialog.showErrorBox("Failed to start", error instanceof Error ? error.message : String(error));
    app.exit(1);
  }
}

app.on("window-all-closed", () => app.quit());
void start();
