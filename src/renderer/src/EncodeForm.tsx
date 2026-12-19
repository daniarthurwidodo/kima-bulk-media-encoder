import type { VideoEncoder } from "../../shared/encoding-options";
import { PathPicker } from "./PathPicker";
import { SettingsCard } from "./SettingsCard";
import { useEncodeForm } from "./use-encode-form";

export function EncodeForm({ encoders }: { encoders: VideoEncoder[] }) {
  const { form, updateForm, pickInputFiles, pickOutputFolder, errorMessage } = useEncodeForm(
    encoders[0].name,
  );

  return (
    <>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <div className="columns">
        <PathPicker title="Input videos" buttonLabel="Choose files" paths={form.inputPaths}
          onPick={pickInputFiles} />
        <div className="stack">
          <SettingsCard encoders={encoders} values={form} onChange={updateForm} />
          <PathPicker title="Output folder" buttonLabel="Choose folder"
            paths={form.outputFolder ? [form.outputFolder] : []} onPick={pickOutputFolder} />
        </div>
      </div>
    </>
  );
}
