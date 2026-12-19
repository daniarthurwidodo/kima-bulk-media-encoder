import type { IconType } from "react-icons";
import { TiArrowSync, TiMinus, TiTick, TiTime, TiWarning } from "react-icons/ti";
import { FILE_STATUS, type FileProgress } from "../../../../../shared/app-api";
import { ProgressBar } from "../../../components/ProgressBar";
import { queuedProgress, useRunStore } from "../stores/run-store";
import "./FileStatus.css";

const STATUS_LABELS: Record<FileProgress["status"], string> = {
  [FILE_STATUS.QUEUED]: "Waiting",
  [FILE_STATUS.ENCODING]: "Encoding",
  [FILE_STATUS.DONE]: "Done",
  [FILE_STATUS.FAILED]: "Failed",
  [FILE_STATUS.CANCELLED]: "Cancelled",
};

const STATUS_ICONS: Record<FileProgress["status"], IconType> = {
  [FILE_STATUS.QUEUED]: TiTime,
  [FILE_STATUS.ENCODING]: TiArrowSync,
  [FILE_STATUS.DONE]: TiTick,
  [FILE_STATUS.FAILED]: TiWarning,
  [FILE_STATUS.CANCELLED]: TiMinus,
};

export function FileStatus({ inputPath }: { inputPath: string }) {
  const progress = useRunStore((state) => state.progressByPath[inputPath]);
  const { status, percent, message } = progress ?? queuedProgress(inputPath);
  const StatusIcon = STATUS_ICONS[status];

  return (
    <div className={`status status-${status}`}>
      <span className="status-label">
        <StatusIcon aria-hidden />
        {STATUS_LABELS[status]}
        {status === FILE_STATUS.ENCODING && ` ${percent}%`}
      </span>
      {status === FILE_STATUS.ENCODING && <ProgressBar label="File progress" percent={percent} />}
      {message && <span>{message}</span>}
    </div>
  );
}
