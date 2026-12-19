import { ipcMain } from "electron";
import type { DatabaseSync } from "node:sqlite";
import { IPC_CHANNELS, type SystemStatus } from "../shared/app-api";
import { VIDEO_ENCODERS, type VideoEncoder } from "../shared/encoding-options";
import { getSqliteVersion } from "./database";
import { selectOutputFolder, selectVideoFiles } from "./dialogs";
import { listEncoderNames } from "./ffmpeg";

async function listVideoEncoders(): Promise<VideoEncoder[]> {
  const availableNames = new Set(await listEncoderNames());
  return VIDEO_ENCODERS.filter((encoder) => availableNames.has(encoder.name));
}

export function registerIpcHandlers(database: DatabaseSync): void {
  ipcMain.handle(IPC_CHANNELS.SYSTEM_STATUS, async (): Promise<SystemStatus> => ({
    sqliteVersion: getSqliteVersion(database),
    ffmpegEncoderCount: (await listEncoderNames()).length,
  }));
  ipcMain.handle(IPC_CHANNELS.LIST_VIDEO_ENCODERS, listVideoEncoders);
  ipcMain.handle(IPC_CHANNELS.SELECT_VIDEO_FILES, selectVideoFiles);
  ipcMain.handle(IPC_CHANNELS.SELECT_OUTPUT_FOLDER, selectOutputFolder);
}
