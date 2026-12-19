import { useState } from "react";
import {
  BITRATE_OPTIONS,
  FPS_OPTIONS,
  QUALITY_OPTIONS,
  RATE_MODES,
  type RateMode,
} from "../../../../../shared/encoding-options";
import { toErrorMessage } from "../../../../../shared/error-message";

const DEFAULT_BITRATE = BITRATE_OPTIONS[2].value;
const DEFAULT_QUALITY = QUALITY_OPTIONS[1].value;

export function useEncodeForm(defaultEncoderName: string) {
  const [form, setForm] = useState({
    inputPaths: [] as string[],
    outputFolder: "",
    encoderName: defaultEncoderName,
    rateMode: RATE_MODES.QUALITY as RateMode,
    quality: DEFAULT_QUALITY,
    bitrateKbps: DEFAULT_BITRATE,
    fps: FPS_OPTIONS[0].value,
  });
  const [errorMessage, setErrorMessage] = useState("");

  function updateForm(changes: Partial<typeof form>) {
    setForm((current) => ({ ...current, ...changes }));
  }

  async function runPicker(pick: () => Promise<void>) {
    try {
      setErrorMessage("");
      await pick();
    } catch (error) {
      setErrorMessage(toErrorMessage(error));
    }
  }

  const pickInputFiles = () =>
    runPicker(async () => {
      const inputPaths = await window.appApi.selectVideoFiles();
      if (inputPaths.length) updateForm({ inputPaths });
    });

  const pickOutputFolder = () =>
    runPicker(async () => {
      const outputFolder = await window.appApi.selectOutputFolder();
      if (outputFolder) updateForm({ outputFolder });
    });

  return { form, updateForm, pickInputFiles, pickOutputFolder, errorMessage };
}
