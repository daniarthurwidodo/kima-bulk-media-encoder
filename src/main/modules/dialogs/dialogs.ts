import { dialog } from "electron";
import { VIDEO_FILE_EXTENSIONS } from "../../../shared/encoding-options";

export async function selectVideoFiles(): Promise<string[]> {
  const result = await dialog.showOpenDialog({
    properties: ["openFile", "multiSelections"],
    filters: [{ name: "Videos", extensions: VIDEO_FILE_EXTENSIONS }],
  });
  return result.canceled ? [] : result.filePaths;
}

export async function selectOutputFolder(): Promise<string | null> {
  const result = await dialog.showOpenDialog({ properties: ["openDirectory", "createDirectory"] });
  return result.canceled ? null : (result.filePaths[0] ?? null);
}
