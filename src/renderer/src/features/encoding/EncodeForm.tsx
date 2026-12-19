import { TiFolderOpen, TiVideo } from "react-icons/ti";
import { FILE_STATUS } from "../../../../shared/app-api";
import type { VideoEncoder } from "../../../../shared/encoding-options";
import { PathPicker } from "../../components/PathPicker";
import { ActionBar } from "./components/ActionBar";
import { FileStatus } from "./components/FileStatus";
import { SettingsCard } from "./components/SettingsCard";
import { buildEncodeRequest } from "./encode-request";
import { useEncodeForm } from "./hooks/use-encode-form";
import { useEncoding } from "./hooks/use-encoding";
import "./EncodeForm.css";

export function EncodeForm({ encoders }: { encoders: VideoEncoder[] }) {
  const { form, updateForm, pickInputFiles, pickOutputFolder, errorMessage } = useEncodeForm(
    encoders[0].name,
  );
  const encoding = useEncoding();
  const encoder = encoders.find(({ name }) => name === form.encoderName) ?? encoders[0];
  // Progress belongs to the last run; a new file selection hides it.
  const isShowingRun = encoding.runPaths === form.inputPaths;
  const progressFor = (inputPath: string) =>
    encoding.progressByPath[inputPath] ?? { inputPath, status: FILE_STATUS.QUEUED, percent: 0 };
  const message = errorMessage || encoding.errorMessage;

  return (
    <>
      {message && <p role="alert">{message}</p>}
      <fieldset className="columns" disabled={encoding.isEncoding}>
        <PathPicker title="Input videos" buttonLabel="Choose files" icon={TiVideo} paths={form.inputPaths}
          onPick={pickInputFiles}
          renderDetail={(path) => isShowingRun && <FileStatus progress={progressFor(path)} />} />
        <div className="stack">
          <SettingsCard encoders={encoders} values={form} onChange={updateForm} />
          <PathPicker title="Output folder" buttonLabel="Choose folder" icon={TiFolderOpen}
            paths={form.outputFolder ? [form.outputFolder] : []} onPick={pickOutputFolder} />
        </div>
      </fieldset>
      <ActionBar canStart={form.inputPaths.length > 0 && form.outputFolder !== ""}
        isEncoding={encoding.isEncoding} total={isShowingRun ? form.inputPaths.length : 0}
        progress={form.inputPaths.map(progressFor)}
        onStart={() => encoding.start(buildEncodeRequest(form, encoder))}
        onCancel={encoding.cancel} />
    </>
  );
}
