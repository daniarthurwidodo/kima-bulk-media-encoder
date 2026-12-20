import { create } from "zustand";
import {
  DEFAULT_BITRATE_KBPS,
  FPS_OPTIONS,
  QUALITY_OPTIONS,
  RATE_MODES,
  type RateMode,
  type VideoEncoder,
} from "../../../../../shared/encoding-options";
import { toErrorMessage } from "../../../../../shared/error-message";

export interface FormValues {
  inputPaths: string[];
  outputFolder: string;
  encoderName: string; // empty until the user picks one
  rateMode: RateMode;
  quality: string;
  bitrateKbps: string;
  fps: string;
}

interface FormStore extends FormValues {
  errorMessage: string;
  update(changes: Partial<FormValues>): void;
  pickInputFiles(): Promise<void>;
  pickOutputFolder(): Promise<void>;
}

export const findEncoder = (encoders: VideoEncoder[], encoderName: string) =>
  encoders.find(({ name }) => name === encoderName) ?? encoders[0];

export const useFormStore = create<FormStore>()((set) => {
  async function runPicker(pick: () => Promise<void>) {
    try {
      set({ errorMessage: "" });
      await pick();
    } catch (error) {
      set({ errorMessage: toErrorMessage(error) });
    }
  }

  return {
    inputPaths: [],
    outputFolder: "",
    encoderName: "",
    rateMode: RATE_MODES.QUALITY,
    quality: QUALITY_OPTIONS[1].value,
    bitrateKbps: DEFAULT_BITRATE_KBPS,
    fps: FPS_OPTIONS[0].value,
    errorMessage: "",
    update: (changes) => set(changes),
    pickInputFiles: () =>
      runPicker(async () => {
        const inputPaths = await window.appApi.selectVideoFiles();
        if (inputPaths.length) set({ inputPaths });
      }),
    pickOutputFolder: () =>
      runPicker(async () => {
        const outputFolder = await window.appApi.selectOutputFolder();
        if (outputFolder) set({ outputFolder });
      }),
  };
});
