import { app } from "electron";
import ffmpegStaticPath from "ffmpeg-static";
import ffmpeg from "fluent-ffmpeg";
import path from "node:path";

const WINDOWS_PLATFORM = "win32";
const BUNDLED_FFMPEG_FILE = process.platform === WINDOWS_PLATFORM ? "ffmpeg.exe" : "ffmpeg";

const ffmpegPath = app.isPackaged
  ? path.join(process.resourcesPath, "ffmpeg", BUNDLED_FFMPEG_FILE)
  : ffmpegStaticPath;

if (!ffmpegPath) throw new Error("ffmpeg-static has no binary for this platform");
ffmpeg.setFfmpegPath(ffmpegPath);

export { ffmpeg, ffmpegPath };

export function listEncoderNames(): Promise<string[]> {
  return new Promise((resolve, reject) => {
    ffmpeg.getAvailableEncoders((error, encoders) => {
      if (error) return reject(new Error(`ffmpeg failed to list encoders: ${error.message}`));
      resolve(Object.keys(encoders));
    });
  });
}
