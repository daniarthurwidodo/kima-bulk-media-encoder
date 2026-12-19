import type { EncodeRequest } from "../../../../shared/app-api";
import { RATE_MODES, type VideoEncoder } from "../../../../shared/encoding-options";
import type { FormValues } from "./stores/form-store";

// Fields are picked one by one: the store also holds actions, which cannot cross IPC.
export function buildEncodeRequest(form: FormValues, encoder: VideoEncoder): EncodeRequest {
  const { inputPaths, outputFolder, quality, bitrateKbps, fps } = form;
  const rateMode = encoder.crf ? form.rateMode : RATE_MODES.BITRATE;
  return { inputPaths, outputFolder, quality, bitrateKbps, fps, rateMode, encoderName: encoder.name };
}
