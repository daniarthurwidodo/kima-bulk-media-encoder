import type { VideoEncoder } from "./encoding-options";

export const IPC_CHANNELS = {
  SYSTEM_STATUS: "system:status",
  LIST_VIDEO_ENCODERS: "encoders:list",
  SELECT_VIDEO_FILES: "dialog:video-files",
  SELECT_OUTPUT_FOLDER: "dialog:output-folder",
} as const;

export interface SystemStatus {
  sqliteVersion: string;
  ffmpegEncoderCount: number;
}

export interface AppApi {
  getSystemStatus(): Promise<SystemStatus>;
  listVideoEncoders(): Promise<VideoEncoder[]>;
  selectVideoFiles(): Promise<string[]>;
  selectOutputFolder(): Promise<string | null>;
}
