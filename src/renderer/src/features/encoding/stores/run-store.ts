import { create } from "zustand";
import {
  FILE_STATUS,
  type EncodeRequest,
  type FileProgress,
} from "../../../../../shared/app-api";
import { toErrorMessage } from "../../../../../shared/error-message";

interface RunStore {
  runPaths: string[];
  progressByPath: Record<string, FileProgress>;
  isEncoding: boolean;
  errorMessage: string;
  start(request: EncodeRequest): Promise<void>;
  cancel(): Promise<void>;
}

export const queuedProgress = (inputPath: string): FileProgress => ({
  inputPath,
  status: FILE_STATUS.QUEUED,
  percent: 0,
});

export const useRunStore = create<RunStore>()((set) => ({
  runPaths: [],
  progressByPath: {},
  isEncoding: false,
  errorMessage: "",

  async start(request) {
    set({ runPaths: request.inputPaths, progressByPath: {}, errorMessage: "", isEncoding: true });
    const unsubscribe = window.appApi.onEncodeProgress((progress) =>
      set(({ progressByPath }) => ({
        progressByPath: { ...progressByPath, [progress.inputPath]: progress },
      })),
    );
    try {
      await window.appApi.startEncoding(request);
    } catch (error) {
      set({ errorMessage: toErrorMessage(error) });
    } finally {
      unsubscribe();
      set({ isEncoding: false });
    }
  },

  async cancel() {
    try {
      await window.appApi.cancelEncoding();
    } catch (error) {
      set({ errorMessage: toErrorMessage(error) });
    }
  },
}));
