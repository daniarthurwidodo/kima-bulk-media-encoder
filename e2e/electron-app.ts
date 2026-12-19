import { _electron, test, type ElectronApplication, type Page } from "@playwright/test";

export function useApp() {
  const app = {} as {
    electronApp: ElectronApplication;
    page: Page;
    stubOpenDialog: (filePaths: string[]) => Promise<void>;
  };

  test.beforeEach(async ({}, testInfo) => {
    app.electronApp = await _electron.launch({
      args: [".", `--user-data-dir=${testInfo.outputPath("user-data")}`],
    });
    app.page = await app.electronApp.firstWindow();
  });

  test.afterEach(async () => {
    await app.electronApp.close();
  });

  app.stubOpenDialog = (filePaths) =>
    app.electronApp.evaluate(({ dialog }, paths) => {
      dialog.showOpenDialog = async () => ({ canceled: paths.length === 0, filePaths: paths });
    }, filePaths);

  return app;
}
