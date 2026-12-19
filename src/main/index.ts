import { app, BrowserWindow, dialog } from "electron";
import path from "node:path";
import { toErrorMessage } from "../shared/error-message";
import { openDatabase } from "./database";
import { cancelBatch, isEncoding } from "./encode-batch";
import { registerIpcHandlers } from "./ipc";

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
    registerIpcHandlers();
    await createWindow();
  } catch (error) {
    dialog.showErrorBox("Failed to start", toErrorMessage(error));
    app.exit(1);
  }
}

app.on("window-all-closed", () => app.quit());
// Quitting mid-encode would leave ffmpeg running and a half-written file behind.
app.on("before-quit", async (event) => {
  if (!isEncoding()) return;
  event.preventDefault();
  await cancelBatch();
  app.quit();
});
void start();
