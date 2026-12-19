import type { EncodeSettings } from "./encode-settings";
import { ffmpeg } from "../ffmpeg/ffmpeg";

interface EncodeJob {
  inputPath: string;
  outputPath: string;
  settings: EncodeSettings;
  signal: AbortSignal;
  onPercent: (percent: number) => void;
}

// ffmpeg reports times as "HH:MM:SS.ss".
function toSeconds(timemark: string): number {
  return timemark.split(":").reduce((total, part) => total * 60 + Number(part), 0);
}

export function encodeFile(job: EncodeJob): Promise<void> {
  const { inputPath, outputPath, settings, signal, onPercent } = job;

  return new Promise((resolve, reject) => {
    let durationSeconds = 0;
    const command = ffmpeg(inputPath)
      .videoCodec(settings.videoCodec)
      .audioCodec(settings.audioCodec)
      .outputOptions(settings.outputOptions);
    const stop = () => command.kill("SIGKILL");
    const finish = (error?: Error) => {
      signal.removeEventListener("abort", stop);
      if (error) return reject(error);
      resolve();
    };

    signal.addEventListener("abort", stop);
    command
      // An abort that arrives before ffmpeg has spawned has nothing to kill yet.
      .on("start", () => signal.aborted && stop())
      .on("codecData", (data) => (durationSeconds = toSeconds(data.duration)))
      .on("progress", ({ timemark }) => {
        const ratio = toSeconds(timemark) / durationSeconds;
        if (Number.isFinite(ratio)) onPercent(Math.round(Math.min(Math.max(ratio, 0), 1) * 100));
      })
      // ffmpeg's own output says why it failed, so keep it for the log.
      .on("error", (error, _stdout, stderr) => finish(Object.assign(error, { stderr })))
      .on("end", () => finish())
      .save(outputPath);
  });
}
