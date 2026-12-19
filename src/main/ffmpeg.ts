import ffmpegPath from "ffmpeg-static";
import ffmpeg from "fluent-ffmpeg";

if (!ffmpegPath) throw new Error("ffmpeg-static has no binary for this platform");
ffmpeg.setFfmpegPath(ffmpegPath);

export function countEncoders(): Promise<number> {
  return new Promise((resolve, reject) => {
    ffmpeg.getAvailableEncoders((error, encoders) => {
      if (error) return reject(new Error(`ffmpeg failed to list encoders: ${error.message}`));
      resolve(Object.keys(encoders).length);
    });
  });
}
