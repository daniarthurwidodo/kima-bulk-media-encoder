import { ipcMain } from "electron";
import { IPC_CHANNELS, type EncodeRequest, type FileProgress } from "../shared/app-api";
import { VIDEO_ENCODERS, type VideoEncoder } from "../shared/encoding-options";
import { cancelBatch, startBatch } from "./encode-batch";
import { selectOutputFolder, selectVideoFiles } from "./dialogs";
import { listEncoderNames } from "./ffmpeg";

async function listVideoEncoders(): Promise<VideoEncoder[]> {
  const availableNames = new Set(await listEncoderNames());
  return VIDEO_ENCODERS.filter((encoder) => availableNames.has(encoder.name));
}

export function registerIpcHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.LIST_VIDEO_ENCODERS, listVideoEncoders);
  ipcMain.handle(IPC_CHANNELS.SELECT_VIDEO_FILES, selectVideoFiles);
  ipcMain.handle(IPC_CHANNELS.SELECT_OUTPUT_FOLDER, selectOutputFolder);
  ipcMain.handle(IPC_CHANNELS.START_ENCODING, (event, request: EncodeRequest) =>
    startBatch(request, (progress: FileProgress) => {
      if (!event.sender.isDestroyed()) event.sender.send(IPC_CHANNELS.ENCODE_PROGRESS, progress);
    }),
  );
  ipcMain.handle(IPC_CHANNELS.CANCEL_ENCODING, () => cancelBatch());
}
