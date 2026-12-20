import { expect, test } from "@playwright/test";
import ffmpegPath from "ffmpeg-static";
import { canEncode, selectUsableEncoders } from "../src/main/modules/ffmpeg/encoder-probe";
import { VIDEO_ENCODERS } from "../src/shared/encoding-options";

test("hides GPU encoders this machine cannot run", async () => {
  const compiled = VIDEO_ENCODERS.map(({ name }) => name);
  const usable = await selectUsableEncoders(VIDEO_ENCODERS, compiled, async (name) =>
    name.endsWith("_nvenc"),
  );
  const names = usable.map(({ name }) => name);

  expect(names).toEqual(expect.arrayContaining(["libx264", "h264_nvenc", "hevc_nvenc"]));
  expect(names).not.toContain("h264_amf");
  expect(names).not.toContain("h264_qsv");
});

test("a test encode tells whether an encoder works", async () => {
  const binary = ffmpegPath as unknown as string;
  expect(await canEncode(binary, "libx264")).toBe(true);
  expect(await canEncode(binary, "no_such_encoder")).toBe(false);
});

test("a failed test encode reports ffmpeg's reason", async () => {
  let reason = "";
  await canEncode(ffmpegPath as unknown as string, "no_such_encoder", (error) => {
    reason = String(error);
  });
  expect(reason).toContain("no_such_encoder");
});
