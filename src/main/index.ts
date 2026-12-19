import { app, BrowserWindow, dialog } from "electron";
import path from "node:path";
import { toErrorMessage } from "../shared/error-message";
import { registerDatabaseModule } from "./modules/database/database.module";
import { registerDialogsModule } from "./modules/dialogs/dialogs.module";
import { registerEncodingModule } from "./modules/encoding/encoding.module";
import { registerFfmpegModule } from "./modules/ffmpeg/ffmpeg.module";
import { getLogger, registerLoggerModule } from "./modules/logger/logger";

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
    registerLoggerModule();
    await app.whenReady();
    registerDatabaseModule();
    registerDialogsModule();
    registerFfmpegModule();
    registerEncodingModule();
    await createWindow();
  } catch (error) {
    getLogger().error({ err: error }, "startup failed");
    dialog.showErrorBox("Failed to start", toErrorMessage(error));
    app.exit(1);
  }
}

app.on("window-all-closed", () => app.quit());
void start();
