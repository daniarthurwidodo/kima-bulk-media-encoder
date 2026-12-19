import type { EncodeRequest } from "../shared/app-api";
import {
  BITRATE_OPTIONS,
  FPS_OPTIONS,
  RATE_MODES,
  SOURCE_FPS,
  VIDEO_ENCODERS,
  type Quality,
  type VideoEncoder,
} from "../shared/encoding-options";

export interface EncodeSettings {
  videoCodec: string;
  audioCodec: string;
  extension: string;
  outputOptions: string[];
}

function assertOption(options: { value: string }[], value: string, field: string): void {
  if (!options.some((option) => option.value === value)) throw new Error(`Unknown ${field}: ${value}`);
}

function rateOptions(request: EncodeRequest, encoder: VideoEncoder): string[] {
  if (request.rateMode === RATE_MODES.BITRATE) {
    assertOption(BITRATE_OPTIONS, request.bitrateKbps, "bitrate");
    return ["-b:v", `${request.bitrateKbps}k`];
  }
  const crf = encoder.crf?.[request.quality as Quality];
  if (crf === undefined) throw new Error(`${encoder.label} has no "${request.quality}" level`);
  return ["-crf", String(crf), ...(encoder.qualityOptions ?? [])];
}

export function buildEncodeSettings(request: EncodeRequest): EncodeSettings {
  const encoder = VIDEO_ENCODERS.find(({ name }) => name === request.encoderName);
  if (!encoder) throw new Error(`Unknown encoder: ${request.encoderName}`);
  assertOption(FPS_OPTIONS, request.fps, "FPS");
  const fpsOptions = request.fps === SOURCE_FPS ? [] : ["-r", request.fps];

  return {
    videoCodec: encoder.name,
    audioCodec: encoder.container.audioCodec,
    extension: encoder.container.extension,
    outputOptions: [
      ...encoder.outputOptions,
      ...encoder.container.outputOptions,
      ...rateOptions(request, encoder),
      ...fpsOptions,
    ],
  };
}
