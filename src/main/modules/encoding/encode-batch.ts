import { rm, stat } from "node:fs/promises";
import { FILE_STATUS, type EncodeRequest, type FileProgress } from "../../../shared/app-api";
import { toErrorMessage } from "../../../shared/error-message";
import { getLogger } from "../logger/logger";
import { encodeFile } from "./encode-file";
import { validateEncodeRequest } from "./encode-request.schema";
import { buildEncodeSettings, type EncodeSettings } from "./encode-settings";
import { freeOutputPath } from "./output-path";

type Report = (progress: FileProgress) => void;

interface Batch {
  outputFolder: string;
  settings: EncodeSettings;
  signal: AbortSignal;
  report: Report;
}

let activeBatch: { controller: AbortController; finished: Promise<void> } | null = null;

export const isEncoding = () => activeBatch !== null;

export async function cancelBatch(): Promise<void> {
  activeBatch?.controller.abort();
  await activeBatch?.finished.catch(() => undefined); // the starter receives the error
}

async function encodeOne(inputPath: string, batch: Batch): Promise<void> {
  const { outputFolder, settings, signal, report } = batch;
  if (signal.aborted) return report({ inputPath, status: FILE_STATUS.CANCELLED, percent: 0 });

  const outputPath = freeOutputPath(inputPath, outputFolder, settings.extension);
  const onPercent = (percent: number) =>
    report({ inputPath, status: FILE_STATUS.ENCODING, percent });
  try {
    onPercent(0);
    await encodeFile({ inputPath, outputPath, settings, signal, onPercent });
    report({ inputPath, status: FILE_STATUS.DONE, percent: 100 });
  } catch (error) {
    await rm(outputPath, { force: true });
    const status = signal.aborted ? FILE_STATUS.CANCELLED : FILE_STATUS.FAILED;
    const message = signal.aborted ? undefined : toErrorMessage(error);
    if (!signal.aborted) getLogger().error({ err: error, inputPath, settings }, "encode failed");
    report({ inputPath, status, percent: 0, message });
  }
}

async function runBatch(request: EncodeRequest, signal: AbortSignal, report: Report) {
  const settings = buildEncodeSettings(request);
  const folder = await stat(request.outputFolder);
  if (!folder.isDirectory()) throw new Error("Output folder is not a folder");

  const batch = { outputFolder: request.outputFolder, settings, signal, report };
  for (const inputPath of request.inputPaths) {
    await encodeOne(inputPath, batch);
  }
}

export async function startBatch(request: EncodeRequest, report: Report): Promise<void> {
  if (activeBatch) throw new Error("Encoding is already running");
  const validRequest = validateEncodeRequest(request);

  const controller = new AbortController();
  activeBatch = { controller, finished: runBatch(validRequest, controller.signal, report) };
  try {
    await activeBatch.finished;
  } finally {
    activeBatch = null;
  }
}
