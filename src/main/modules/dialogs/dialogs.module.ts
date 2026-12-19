import { ipcMain } from "electron";
import { IPC_CHANNELS } from "../../../shared/app-api";
import { selectOutputFolder, selectVideoFiles } from "./dialogs";

export function registerDialogsModule(): void {
  ipcMain.handle(IPC_CHANNELS.SELECT_VIDEO_FILES, selectVideoFiles);
  ipcMain.handle(IPC_CHANNELS.SELECT_OUTPUT_FOLDER, selectOutputFolder);
}
