export const IPC_CHANNELS = { SYSTEM_STATUS: "system:status" } as const;

export interface SystemStatus {
  sqliteVersion: string;
  ffmpegEncoderCount: number;
}

export interface AppApi {
  getSystemStatus(): Promise<SystemStatus>;
}
