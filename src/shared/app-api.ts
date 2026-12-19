import type { VideoEncoder } from "./encoding-options";

export const IPC_CHANNELS = {
  LIST_VIDEO_ENCODERS: "encoders:list",
  SELECT_VIDEO_FILES: "dialog:video-files",
  SELECT_OUTPUT_FOLDER: "dialog:output-folder",
} as const;

export interface AppApi {
  listVideoEncoders(): Promise<VideoEncoder[]>;
  selectVideoFiles(): Promise<string[]>;
  selectOutputFolder(): Promise<string | null>;
}
