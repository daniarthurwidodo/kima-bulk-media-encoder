import { contextBridge, ipcRenderer } from "electron";
import { IPC_CHANNELS, type AppApi } from "../shared/app-api";

const appApi: AppApi = {
  getSystemStatus: () => ipcRenderer.invoke(IPC_CHANNELS.SYSTEM_STATUS),
  listVideoEncoders: () => ipcRenderer.invoke(IPC_CHANNELS.LIST_VIDEO_ENCODERS),
  selectVideoFiles: () => ipcRenderer.invoke(IPC_CHANNELS.SELECT_VIDEO_FILES),
  selectOutputFolder: () => ipcRenderer.invoke(IPC_CHANNELS.SELECT_OUTPUT_FOLDER),
};

contextBridge.exposeInMainWorld("appApi", appApi);
