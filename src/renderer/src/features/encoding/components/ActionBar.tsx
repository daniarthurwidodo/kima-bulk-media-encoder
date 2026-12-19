import { TiCancel, TiMediaPlay } from "react-icons/ti";
import { FILE_STATUS, type FileProgress } from "../../../../../shared/app-api";
import type { VideoEncoder } from "../../../../../shared/encoding-options";
import { ProgressBar } from "../../../components/ProgressBar";
import { buildEncodeRequest } from "../encode-request";
import { useFormStore } from "../stores/form-store";
import { queuedProgress, useRunStore } from "../stores/run-store";
import "./ActionBar.css";

const UNFINISHED: FileProgress["status"][] = [FILE_STATUS.QUEUED, FILE_STATUS.ENCODING];

function summarize(total: number, progress: FileProgress[]) {
  const finished = progress.filter(({ status }) => !UNFINISHED.includes(status));
  const doneCount = progress.filter(({ status }) => status === FILE_STATUS.DONE).length;
  const current = progress.find(({ status }) => status === FILE_STATUS.ENCODING);
  const percent = (finished.length * 100 + (current?.percent ?? 0)) / total;
  return { doneCount, percent };
}

export function ActionBar({ encoder }: { encoder: VideoEncoder }) {
  const form = useFormStore();
  const { runPaths, progressByPath, isEncoding, start, cancel } = useRunStore();
  const total = runPaths === form.inputPaths ? runPaths.length : 0;
  const progress = form.inputPaths.map((path) => progressByPath[path] ?? queuedProgress(path));
  const { doneCount, percent } = summarize(total || 1, progress);
  const canStart = form.inputPaths.length > 0 && form.outputFolder !== "";

  return (
    <div className="action-bar">
      {total > 0 && (
        <div className="overall">
          <span>
            {doneCount} of {total} done
          </span>
          <ProgressBar label="Overall progress" percent={percent} />
        </div>
      )}
      {isEncoding ? (
        <button type="button" onClick={cancel}>
          <TiCancel aria-hidden />
          Cancel
        </button>
      ) : (
        <button type="button" className="primary" disabled={!canStart} onClick={() => start(buildEncodeRequest(form, encoder))}>
          <TiMediaPlay aria-hidden />
          Start encoding
        </button>
      )}
    </div>
  );
}
