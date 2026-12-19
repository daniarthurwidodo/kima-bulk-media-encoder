import { FPS_OPTIONS, type VideoEncoder } from "../../../../../shared/encoding-options";
import { Card } from "../../../components/Card";
import { SelectField } from "../../../components/SelectField";
import { findEncoder, useFormStore } from "../stores/form-store";
import { RateControl } from "./RateControl";

export function SettingsCard({ encoders }: { encoders: VideoEncoder[] }) {
  const { encoderName, fps, update } = useFormStore();
  const selectedEncoder = findEncoder(encoders, encoderName);
  const encoderOptions = encoders.map(({ name, label }) => ({ value: name, label }));

  return (
    <Card>
      <h2>Settings</h2>
      <SelectField label="Encoder" value={selectedEncoder.name} options={encoderOptions}
        onChange={(name) => update({ encoderName: name })} />
      <RateControl supportsQuality={Boolean(selectedEncoder.crf)} />
      <SelectField label="FPS" value={fps} options={FPS_OPTIONS}
        onChange={(value) => update({ fps: value })} />
    </Card>
  );
}
