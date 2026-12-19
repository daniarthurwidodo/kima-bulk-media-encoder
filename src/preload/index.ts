import { contextBridge, ipcRenderer } from "electron";
import { IPC_CHANNELS, type AppApi } from "../shared/system-status";

const appApi: AppApi = {
  getSystemStatus: () => ipcRenderer.invoke(IPC_CHANNELS.SYSTEM_STATUS),
};

contextBridge.exposeInMainWorld("appApi", appApi);
