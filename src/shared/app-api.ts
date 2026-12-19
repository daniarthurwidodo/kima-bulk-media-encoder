import type { RateMode, VideoEncoder } from "./encoding-options";

export const IPC_CHANNELS = {
  LIST_VIDEO_ENCODERS: "encoders:list",
  SELECT_VIDEO_FILES: "dialog:video-files",
  SELECT_OUTPUT_FOLDER: "dialog:output-folder",
  START_ENCODING: "encode:start",
  CANCEL_ENCODING: "encode:cancel",
  ENCODE_PROGRESS: "encode:progress",
} as const;

export const FILE_STATUS = {
  QUEUED: "queued",
  ENCODING: "encoding",
  DONE: "done",
  FAILED: "failed",
  CANCELLED: "cancelled",
} as const;

export interface FileProgress {
  inputPath: string;
  status: (typeof FILE_STATUS)[keyof typeof FILE_STATUS];
  percent: number;
  message?: string;
}

export interface EncodeRequest {
  inputPaths: string[];
  outputFolder: string;
  encoderName: string;
  rateMode: RateMode;
  quality: string;
  bitrateKbps: string;
  fps: string;
}

export interface AppApi {
  listVideoEncoders(): Promise<VideoEncoder[]>;
  selectVideoFiles(): Promise<string[]>;
  selectOutputFolder(): Promise<string | null>;
  startEncoding(request: EncodeRequest): Promise<void>;
  cancelEncoding(): Promise<void>;
  onEncodeProgress(listener: (progress: FileProgress) => void): () => void;
}
