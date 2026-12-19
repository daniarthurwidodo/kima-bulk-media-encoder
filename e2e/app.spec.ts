import { _electron, expect, test } from "@playwright/test";

test("app reads SQLite and FFmpeg through IPC", async ({}, testInfo) => {
  const electronApp = await _electron.launch({
    args: [".", `--user-data-dir=${testInfo.outputPath("user-data")}`],
  });
  try {
    const window = await electronApp.firstWindow();
    await expect(window.getByText(/^SQLite 3\./)).toBeVisible();
    await expect(window.getByText(/^FFmpeg encoders: [1-9]/)).toBeVisible();
  } finally {
    await electronApp.close();
  }
});
