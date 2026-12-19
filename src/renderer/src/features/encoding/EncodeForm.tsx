import { TiFolderOpen, TiVideo } from "react-icons/ti";
import type { VideoEncoder } from "../../../../shared/encoding-options";
import { PathPicker } from "../../components/PathPicker";
import { ActionBar } from "./components/ActionBar";
import { FileStatus } from "./components/FileStatus";
import { SettingsCard } from "./components/SettingsCard";
import { findEncoder, useFormStore } from "./stores/form-store";
import { useRunStore } from "./stores/run-store";
import "./EncodeForm.css";

export function EncodeForm({ encoders }: { encoders: VideoEncoder[] }) {
  const form = useFormStore();
  const { runPaths, isEncoding, errorMessage } = useRunStore();
  // Progress belongs to the last run; a new file selection hides it.
  const isShowingRun = runPaths === form.inputPaths;
  const message = form.errorMessage || errorMessage;

  return (
    <>
      {message && <p role="alert">{message}</p>}
      <fieldset className="columns" disabled={isEncoding}>
        <PathPicker title="Input videos" buttonLabel="Choose files" icon={TiVideo}
          paths={form.inputPaths} onPick={form.pickInputFiles}
          renderDetail={(path) => isShowingRun && <FileStatus inputPath={path} />} />
        <div className="stack">
          <SettingsCard encoders={encoders} />
          <PathPicker title="Output folder" buttonLabel="Choose folder" icon={TiFolderOpen}
            paths={form.outputFolder ? [form.outputFolder] : []} onPick={form.pickOutputFolder} />
        </div>
      </fieldset>
      <ActionBar encoder={findEncoder(encoders, form.encoderName)} />
    </>
  );
}
