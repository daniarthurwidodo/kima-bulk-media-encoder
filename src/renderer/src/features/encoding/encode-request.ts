import type { EncodeRequest } from "../../../../shared/app-api";
import { RATE_MODES, type VideoEncoder } from "../../../../shared/encoding-options";

export function buildEncodeRequest(form: EncodeRequest, encoder: VideoEncoder): EncodeRequest {
  return { ...form, rateMode: encoder.crf ? form.rateMode : RATE_MODES.BITRATE };
}
