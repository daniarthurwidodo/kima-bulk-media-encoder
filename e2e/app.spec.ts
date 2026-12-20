import { expect, test } from "@playwright/test";
import { existsSync } from "node:fs";
import { useApp } from "./electron-app";

const app = useApp();

test("app creates its database and lists encoders", async ({}, testInfo) => {
  await expect(app.page.getByLabel("Encoder")).toHaveValue("libx264");
  expect(existsSync(testInfo.outputPath("user-data", "app.db"))).toBe(true);
});

test("user picks files and output folder, cancel keeps selection", async () => {
  await app.stubOpenDialog(["/videos/a.mp4", "/videos/b.mov"]);
  await app.page.getByRole("button", { name: "Choose files" }).click();
  await expect(app.page.getByRole("listitem")).toHaveText(["a.mp4/videos/", "b.mov/videos/"]);

  await app.stubOpenDialog([]);
  await app.page.getByRole("button", { name: "Choose files" }).click();
  await expect(app.page.getByRole("listitem")).toHaveCount(2);

  await app.stubOpenDialog(["/videos/out"]);
  await app.page.getByRole("button", { name: "Choose folder" }).click();
  await expect(app.page.getByTitle("/videos/out")).toBeVisible();
});

test("hardware encoder allows bitrate only", async () => {
  await app.page.getByLabel("FPS").selectOption("30");
  await expect(app.page.getByLabel("Compression", { exact: true })).toBeVisible();

  const encoder = app.page.getByLabel("Encoder");
  test.skip(!(await encoder.locator("[value=h264_videotoolbox]").count()), "no Mac hardware encoder");
  await encoder.selectOption("h264_videotoolbox");
  await expect(app.page.getByLabel("Compression level")).toBeDisabled();
  await expect(app.page.getByLabel("Bitrate", { exact: true })).toBeVisible();
});

test("starts light even on a dark OS, and remembers the chosen theme", async () => {
  const root = app.page.locator("html");
  await app.page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveAttribute("data-theme", "light");
  await expect(root).toHaveCSS("background-color", "rgb(245, 245, 247)");

  await app.page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(root).toHaveCSS("background-color", "rgb(16, 16, 19)");

  await app.page.reload();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(app.page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
});

test("offers 3 Mbps and still defaults to 5 Mbps", async () => {
  await app.page.getByText("Fixed bitrate").click();
  const bitrate = app.page.getByLabel("Bitrate", { exact: true });
  await expect(bitrate).toHaveValue("5000");
  await bitrate.selectOption({ label: "3 Mbps" });
  await expect(bitrate).toHaveValue("3000");
});

test("shows an animated loading screen in the saved theme", async () => {
  await app.page.getByRole("button", { name: "Switch to dark theme" }).click();
  // Keep the app loading so the splash can be inspected.
  await app.electronApp.evaluate(({ ipcMain }) => {
    ipcMain.removeHandler("encoders:list");
    ipcMain.handle("encoders:list", () => new Promise(() => undefined));
  });
  await app.page.reload();

  await expect(app.page.getByRole("status", { name: "Loading" })).toBeVisible();
  await expect(app.page.locator("html")).toHaveAttribute("data-theme", "dark");
});
