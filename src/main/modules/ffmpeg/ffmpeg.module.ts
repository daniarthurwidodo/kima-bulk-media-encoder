import { ipcMain } from "electron";
import { IPC_CHANNELS } from "../../../shared/app-api";
import { VIDEO_ENCODERS, type VideoEncoder } from "../../../shared/encoding-options";
import { listEncoderNames } from "./ffmpeg";

async function listVideoEncoders(): Promise<VideoEncoder[]> {
  const availableNames = new Set(await listEncoderNames());
  return VIDEO_ENCODERS.filter((encoder) => availableNames.has(encoder.name));
}

export function registerFfmpegModule(): void {
  ipcMain.handle(IPC_CHANNELS.LIST_VIDEO_ENCODERS, listVideoEncoders);
}
