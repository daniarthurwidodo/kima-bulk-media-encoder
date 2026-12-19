import { FPS_OPTIONS, type VideoEncoder } from "../../shared/encoding-options";
import { PathPicker } from "./PathPicker";
import { RateControl } from "./RateControl";
import { SelectField } from "./SelectField";
import { useEncodeForm } from "./use-encode-form";

export function EncodeForm({ encoders }: { encoders: VideoEncoder[] }) {
  const { form, updateForm, pickInputFiles, pickOutputFolder, errorMessage } = useEncodeForm(
    encoders[0].name,
  );
  const selectedEncoder = encoders.find((encoder) => encoder.name === form.encoderName);
  const encoderOptions = encoders.map(({ name, label }) => ({ value: name, label }));

  return (
    <>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <PathPicker title="Input videos" buttonLabel="Choose files" paths={form.inputPaths}
        onPick={pickInputFiles} />
      <SelectField label="Encoder" value={form.encoderName} options={encoderOptions}
        onChange={(encoderName) => updateForm({ encoderName })} />
      <RateControl supportsQuality={selectedEncoder?.supportsQuality ?? false} values={form}
        onChange={updateForm} />
      <SelectField label="FPS" value={form.fps} options={FPS_OPTIONS}
        onChange={(fps) => updateForm({ fps })} />
      <PathPicker title="Output folder" buttonLabel="Choose folder"
        paths={form.outputFolder ? [form.outputFolder] : []} onPick={pickOutputFolder} />
    </>
  );
}
