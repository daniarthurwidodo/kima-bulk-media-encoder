import type { EncodeRequest } from "../../../shared/app-api";
import {
  RATE_MODES,
  SOURCE_FPS,
  VIDEO_ENCODERS,
  type Quality,
  type VideoEncoder,
} from "../../../shared/encoding-options";

export interface EncodeSettings {
  videoCodec: string;
  audioCodec: string;
  extension: string;
  outputOptions: string[];
}

function rateOptions(request: EncodeRequest, encoder: VideoEncoder): string[] {
  if (request.rateMode === RATE_MODES.BITRATE) {
    return ["-b:v", `${request.bitrateKbps}k`];
  }
  const crf = encoder.crf?.[request.quality as Quality];
  if (crf === undefined) throw new Error(`${encoder.label} has no "${request.quality}" level`);
  return ["-crf", String(crf), ...(encoder.qualityOptions ?? [])];
}

export function buildEncodeSettings(request: EncodeRequest): EncodeSettings {
  const encoder = VIDEO_ENCODERS.find(({ name }) => name === request.encoderName);
  if (!encoder) throw new Error(`Unknown encoder: ${request.encoderName}`);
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
