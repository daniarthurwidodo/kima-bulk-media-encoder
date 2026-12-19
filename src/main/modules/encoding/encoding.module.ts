import { app, ipcMain } from "electron";
import { IPC_CHANNELS, type EncodeRequest, type FileProgress } from "../../../shared/app-api";
import { cancelBatch, isEncoding, startBatch } from "./encode-batch";

function registerIpcHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.START_ENCODING, (event, request: EncodeRequest) =>
    startBatch(request, (progress: FileProgress) => {
      if (!event.sender.isDestroyed()) event.sender.send(IPC_CHANNELS.ENCODE_PROGRESS, progress);
    }),
  );
  ipcMain.handle(IPC_CHANNELS.CANCEL_ENCODING, () => cancelBatch());
}

// Quitting mid-encode would leave ffmpeg running and a half-written file behind.
function cancelBeforeQuit(): void {
  app.on("before-quit", async (event) => {
    if (!isEncoding()) return;
    event.preventDefault();
    await cancelBatch();
    app.quit();
  });
}

export function registerEncodingModule(): void {
  registerIpcHandlers();
  cancelBeforeQuit();
}
