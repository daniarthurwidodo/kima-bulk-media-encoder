import { useEffect, useState } from "react";
import type { EncodeRequest, FileProgress } from "../../../../../shared/app-api";
import { toErrorMessage } from "../../../../../shared/error-message";

export function useEncoding() {
  const [runPaths, setRunPaths] = useState<string[]>([]);
  const [progressByPath, setProgressByPath] = useState<Record<string, FileProgress>>({});
  const [isEncoding, setIsEncoding] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(
    () =>
      window.appApi.onEncodeProgress((progress) =>
        setProgressByPath((current) => ({ ...current, [progress.inputPath]: progress })),
      ),
    [],
  );

  async function start(request: EncodeRequest) {
    setRunPaths(request.inputPaths);
    setProgressByPath({});
    setErrorMessage("");
    setIsEncoding(true);
    try {
      await window.appApi.startEncoding(request);
    } catch (error) {
      setErrorMessage(toErrorMessage(error));
    } finally {
      setIsEncoding(false);
    }
  }

  async function cancel() {
    try {
      await window.appApi.cancelEncoding();
    } catch (error) {
      setErrorMessage(toErrorMessage(error));
    }
  }

  return { runPaths, progressByPath, isEncoding, errorMessage, start, cancel };
}
