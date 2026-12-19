import { IPC_CHANNELS } from "../../../shared/app-api";
import { handleLogged } from "../logger/logger";
import { selectOutputFolder, selectVideoFiles } from "./dialogs";

export function registerDialogsModule(): void {
  handleLogged(IPC_CHANNELS.SELECT_VIDEO_FILES, selectVideoFiles);
  handleLogged(IPC_CHANNELS.SELECT_OUTPUT_FOLDER, selectOutputFolder);
}
