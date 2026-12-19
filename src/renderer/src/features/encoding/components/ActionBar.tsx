import { TiCancel, TiMediaPlay } from "react-icons/ti";
import { FILE_STATUS, type FileProgress } from "../../../../../shared/app-api";
import { ProgressBar } from "../../../components/ProgressBar";
import "./ActionBar.css";

interface ActionBarProps {
  canStart: boolean;
  isEncoding: boolean;
  total: number;
  progress: FileProgress[];
  onStart: () => void;
  onCancel: () => void;
}

const UNFINISHED: FileProgress["status"][] = [FILE_STATUS.QUEUED, FILE_STATUS.ENCODING];

function summarize(total: number, progress: FileProgress[]) {
  const finished = progress.filter(({ status }) => !UNFINISHED.includes(status));
  const doneCount = progress.filter(({ status }) => status === FILE_STATUS.DONE).length;
  const current = progress.find(({ status }) => status === FILE_STATUS.ENCODING);
  const percent = (finished.length * 100 + (current?.percent ?? 0)) / total;
  return { doneCount, percent };
}

export function ActionBar(props: ActionBarProps) {
  const { canStart, isEncoding, total, progress, onStart, onCancel } = props;
  const { doneCount, percent } = summarize(total || 1, progress);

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
        <button type="button" onClick={onCancel}>
          <TiCancel aria-hidden />
          Cancel
        </button>
      ) : (
        <button type="button" className="primary" disabled={!canStart} onClick={onStart}>
          <TiMediaPlay aria-hidden />
          Start encoding
        </button>
      )}
    </div>
  );
}
