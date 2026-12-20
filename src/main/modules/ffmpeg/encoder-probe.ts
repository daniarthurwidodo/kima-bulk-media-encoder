import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { VideoEncoder } from "../../../shared/encoding-options";

const PROBE_TIMEOUT_MS = 10_000;
const run = promisify(execFile);

// ffmpeg lists GPU encoders even without the GPU, so encode one frame to find out.
export async function canEncode(
  ffmpegPath: string,
  encoderName: string,
  onFailure?: (error: unknown) => void,
): Promise<boolean> {
  const args = ["-loglevel", "error", "-f", "lavfi", "-i", "color=size=256x256",
    "-frames:v", "1", "-c:v", encoderName, "-f", "null", "-"];
  try {
    await run(ffmpegPath, args, { timeout: PROBE_TIMEOUT_MS, windowsHide: true });
    return true;
  } catch (error) {
    onFailure?.(error);
    return false; // expected on machines without that GPU
  }
}

export async function selectUsableEncoders(
  encoders: VideoEncoder[],
  compiledNames: string[],
  probe: (encoderName: string) => Promise<boolean>,
): Promise<VideoEncoder[]> {
  const compiled = new Set(compiledNames);
  const usable: VideoEncoder[] = [];
  for (const encoder of encoders) {
    if (!compiled.has(encoder.name)) continue;
    if (encoder.isHardware && !(await probe(encoder.name))) continue;
    usable.push(encoder);
  }
  return usable;
}
