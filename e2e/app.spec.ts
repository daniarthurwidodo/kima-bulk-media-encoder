import { _electron, expect, test, type ElectronApplication, type Page } from "@playwright/test";
import { existsSync } from "node:fs";

let electronApp: ElectronApplication;
let page: Page;

test.beforeEach(async ({}, testInfo) => {
  electronApp = await _electron.launch({
    args: [".", `--user-data-dir=${testInfo.outputPath("user-data")}`],
  });
  page = await electronApp.firstWindow();
});

test.afterEach(async () => {
  await electronApp.close();
});

function stubOpenDialog(filePaths: string[]) {
  return electronApp.evaluate(({ dialog }, paths) => {
    dialog.showOpenDialog = async () => ({ canceled: paths.length === 0, filePaths: paths });
  }, filePaths);
}

test("app creates its database and lists encoders", async ({}, testInfo) => {
  await expect(page.getByLabel("Encoder")).toHaveValue("libx264");
  expect(existsSync(testInfo.outputPath("user-data", "app.db"))).toBe(true);
});

test("user picks files and output folder, cancel keeps selection", async () => {
  await stubOpenDialog(["/videos/a.mp4", "/videos/b.mov"]);
  await page.getByRole("button", { name: "Choose files" }).click();
  await expect(page.getByRole("listitem")).toHaveText(["a.mp4/videos/", "b.mov/videos/"]);

  await stubOpenDialog([]);
  await page.getByRole("button", { name: "Choose files" }).click();
  await expect(page.getByRole("listitem")).toHaveCount(2);

  await stubOpenDialog(["/videos/out"]);
  await page.getByRole("button", { name: "Choose folder" }).click();
  await expect(page.getByTitle("/videos/out")).toBeVisible();
});

test("hardware encoder allows bitrate only", async () => {
  await page.getByLabel("FPS").selectOption("30");
  await expect(page.getByLabel("Compression", { exact: true })).toBeVisible();

  const encoder = page.getByLabel("Encoder");
  test.skip(!(await encoder.locator("[value=h264_videotoolbox]").count()), "no Mac hardware encoder");
  await encoder.selectOption("h264_videotoolbox");
  await expect(page.getByLabel("Compression level")).toBeDisabled();
  await expect(page.getByLabel("Bitrate", { exact: true })).toBeVisible();
});
