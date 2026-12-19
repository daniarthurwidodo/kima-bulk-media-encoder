import { FILE_STATUS, type FileProgress } from "../../shared/app-api";

const STATUS_LABELS: Record<FileProgress["status"], string> = {
  [FILE_STATUS.QUEUED]: "Waiting",
  [FILE_STATUS.ENCODING]: "Encoding",
  [FILE_STATUS.DONE]: "Done",
  [FILE_STATUS.FAILED]: "Failed",
  [FILE_STATUS.CANCELLED]: "Cancelled",
};

export function FileStatus({ progress }: { progress: FileProgress }) {
  const { status, percent, message } = progress;

  return (
    <div className={`status status-${status}`}>
      <span>
        {STATUS_LABELS[status]}
        {status === FILE_STATUS.ENCODING && ` ${percent}%`}
      </span>
      {status === FILE_STATUS.ENCODING && <progress value={percent} max={100} />}
      {message && <span>{message}</span>}
    </div>
  );
}
