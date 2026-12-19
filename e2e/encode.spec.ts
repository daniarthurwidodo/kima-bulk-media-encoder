import { expect, test } from "@playwright/test";
import ffmpegPath from "ffmpeg-static";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { useApp } from "./electron-app";
import { RATE_MODES } from "../src/shared/encoding-options";

const app = useApp();

// Odd dimensions on purpose: 4:2:0 encoders reject them unless the app rounds them.
function createVideo(filePath: string, seconds: number, size = "321x241") {
  execFileSync(ffmpegPath as unknown as string, [
    "-f", "lavfi", "-i", `testsrc=duration=${seconds}:size=${size}:rate=25`,
    "-f", "lavfi", "-i", `sine=duration=${seconds}`,
    "-shortest", "-c:v", "mpeg4", "-c:a", "aac", "-loglevel", "error", filePath,
  ]);
}

async function choose(inputPaths: string[], outputFolder: string) {
  mkdirSync(outputFolder, { recursive: true });
  await app.stubOpenDialog(inputPaths);
  await app.page.getByRole("button", { name: "Choose files" }).click();
  await app.stubOpenDialog([outputFolder]);
  await app.page.getByRole("button", { name: "Choose folder" }).click();
}

const start = () => app.page.getByRole("button", { name: "Start encoding" });

test("encodes files, keeps going after a failure and never overwrites", async ({}, testInfo) => {
  const good = testInfo.outputPath("clip.mov");
  const broken = testInfo.outputPath("broken.mp4");
  const output = testInfo.outputPath("out");
  createVideo(good, 1);
  writeFileSync(broken, "not a video");

  await expect(start()).toBeDisabled();
  await choose([broken, good], output);
  await start().click();
  await expect(app.page.getByText("1 of 2 done")).toBeVisible({ timeout: 30_000 });
  await expect(app.page.getByText("Failed")).toBeVisible();
  await start().click();
  await expect(start()).toBeEnabled({ timeout: 30_000 });
  await expect.poll(() => readdirSync(output).sort()).toEqual(["clip (1).mp4", "clip.mp4"]);
});

test("every listed encoder works with level and bitrate", async ({}, testInfo) => {
  test.setTimeout(180_000);
  const input = testInfo.outputPath("clip.mov");
  createVideo(input, 1);
  const encoders = await app.page.evaluate(() => window.appApi.listVideoEncoders());

  for (const encoder of encoders) {
    for (const rateMode of Object.values(RATE_MODES)) {
      if (rateMode === RATE_MODES.QUALITY && !encoder.crf) continue;
      const output = testInfo.outputPath(`${encoder.name}-${rateMode}`);
      mkdirSync(output);
      const request = { inputPaths: [input], outputFolder: output, encoderName: encoder.name,
        rateMode, quality: "medium", bitrateKbps: "1000", fps: "24" };
      await app.page.evaluate((payload) => window.appApi.startEncoding(payload), request);
      const file = `${output}/clip.${encoder.container.extension}`;
      expect(existsSync(file) && statSync(file).size > 0, `${encoder.name} ${rateMode}`).toBe(true);
    }
  }
});

test("shows progress and cancel removes the partial file", async ({}, testInfo) => {
  const input = testInfo.outputPath("long.mov");
  const output = testInfo.outputPath("out");
  createVideo(input, 120, "1280x720");

  await choose([input], output);
  await app.page.getByLabel("Encoder").selectOption("libx265");
  await start().click();
  await expect(app.page.getByText(/Encoding [1-9]\d*%/)).toBeVisible({ timeout: 30_000 });
  await expect(app.page.getByRole("button", { name: "Choose files" })).toBeDisabled();
  await expect(app.page.getByRole("progressbar", { name: "Overall progress" })).toBeVisible();
  await app.page.getByRole("button", { name: "Cancel" }).click();
  await expect(app.page.getByText("Cancelled")).toBeVisible();
  expect(readdirSync(output)).toEqual([]);
});

test("quitting mid-encode leaves no ffmpeg process or partial file", async ({}, testInfo) => {
  test.skip(process.platform === "win32", "uses pgrep");
  const input = testInfo.outputPath("long.mov");
  const output = testInfo.outputPath("out");
  createVideo(input, 120, "1280x720");

  await choose([input], output);
  await app.page.getByLabel("Encoder").selectOption("libx265");
  await start().click();
  await expect(app.page.getByText(/Encoding [1-9]\d*%/)).toBeVisible({ timeout: 30_000 });
  await app.electronApp.close();

  expect(readdirSync(output)).toEqual([]);
  // pgrep exits non-zero when nothing matches.
  expect(() => execFileSync("pgrep", ["-f", output])).toThrow();
});

test("rejects a malformed encode request", async ({}, testInfo) => {
  const request = { inputPaths: "not-a-list", outputFolder: testInfo.outputPath(),
    encoderName: "libx264", rateMode: "quality", quality: "medium", bitrateKbps: "1000",
    fps: "source" };
  const run = app.page.evaluate((payload) => window.appApi.startEncoding(payload as never), request);
  await expect(run).rejects.toThrow(/inputPaths/);
});

test("writes failed encodes and rejected requests to the error log", async ({}, testInfo) => {
  const broken = testInfo.outputPath("broken.mp4");
  writeFileSync(broken, "not a video");

  await choose([broken], testInfo.outputPath("out"));
  await start().click();
  await expect(app.page.getByText("Failed", { exact: true })).toBeVisible();
  await app.page.evaluate(() => window.appApi.startEncoding({} as never).catch(() => undefined));

  const log = readFileSync(testInfo.outputPath("user-data", "logs", "error.log"), "utf8");
  expect(log).toContain("broken.mp4");
  expect(log).toContain("Invalid encode request");
});
