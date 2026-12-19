import { contextBridge, ipcRenderer } from "electron";
import { IPC_CHANNELS, type AppApi, type FileProgress } from "../shared/app-api";

const appApi: AppApi = {
  listVideoEncoders: () => ipcRenderer.invoke(IPC_CHANNELS.LIST_VIDEO_ENCODERS),
  selectVideoFiles: () => ipcRenderer.invoke(IPC_CHANNELS.SELECT_VIDEO_FILES),
  selectOutputFolder: () => ipcRenderer.invoke(IPC_CHANNELS.SELECT_OUTPUT_FOLDER),
  startEncoding: (request) => ipcRenderer.invoke(IPC_CHANNELS.START_ENCODING, request),
  cancelEncoding: () => ipcRenderer.invoke(IPC_CHANNELS.CANCEL_ENCODING),
  onEncodeProgress: (listener) => {
    const forward = (_event: unknown, progress: FileProgress) => listener(progress);
    ipcRenderer.on(IPC_CHANNELS.ENCODE_PROGRESS, forward);
    return () => void ipcRenderer.removeListener(IPC_CHANNELS.ENCODE_PROGRESS, forward);
  },
};

contextBridge.exposeInMainWorld("appApi", appApi);
