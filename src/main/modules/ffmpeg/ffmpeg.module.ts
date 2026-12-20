import { IPC_CHANNELS } from "../../../shared/app-api";
import { getLogger, handleLogged } from "../logger/logger";
import { VIDEO_ENCODERS, type VideoEncoder } from "../../../shared/encoding-options";
import { canEncode, selectUsableEncoders } from "./encoder-probe";
import { ffmpegPath, listEncoderNames } from "./ffmpeg";

async function listVideoEncoders(): Promise<VideoEncoder[]> {
  const compiledNames = await listEncoderNames();
  return selectUsableEncoders(VIDEO_ENCODERS, compiledNames, (name) =>
    canEncode(ffmpegPath as string, name, (error) =>
      getLogger().warn({ err: error, encoder: name }, "GPU encoder unavailable"),
    ),
  );
}

export function registerFfmpegModule(): void {
  handleLogged(IPC_CHANNELS.LIST_VIDEO_ENCODERS, listVideoEncoders);
}
