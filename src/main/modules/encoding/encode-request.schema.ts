import Joi from "joi";
import type { EncodeRequest } from "../../../shared/app-api";
import {
  BITRATE_OPTIONS,
  FPS_OPTIONS,
  QUALITY_OPTIONS,
  RATE_MODES,
  VIDEO_ENCODERS,
} from "../../../shared/encoding-options";

const oneOf = (values: string[]) => Joi.string().valid(...values).required();
const valuesOf = (options: { value: string }[]) => options.map(({ value }) => value);

const ENCODE_REQUEST_SCHEMA = Joi.object<EncodeRequest>({
  inputPaths: Joi.array().items(Joi.string()).min(1).required(),
  outputFolder: Joi.string().required(),
  encoderName: oneOf(VIDEO_ENCODERS.map(({ name }) => name)),
  rateMode: oneOf(Object.values(RATE_MODES)),
  quality: oneOf(valuesOf(QUALITY_OPTIONS)),
  bitrateKbps: oneOf(valuesOf(BITRATE_OPTIONS)),
  fps: oneOf(valuesOf(FPS_OPTIONS)),
}).required();

export function validateEncodeRequest(input: unknown): EncodeRequest {
  const { value, error } = ENCODE_REQUEST_SCHEMA.validate(input);
  if (error) throw new Error(`Invalid encode request: ${error.message}`);
  return value;
}
