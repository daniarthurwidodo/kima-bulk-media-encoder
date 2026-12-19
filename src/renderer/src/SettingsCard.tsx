import { FPS_OPTIONS, type RateMode, type VideoEncoder } from "../../shared/encoding-options";
import { RateControl } from "./RateControl";
import { SelectField } from "./SelectField";

interface SettingsCardProps {
  encoders: VideoEncoder[];
  values: {
    encoderName: string;
    rateMode: RateMode;
    quality: string;
    bitrateKbps: string;
    fps: string;
  };
  onChange: (changes: Partial<SettingsCardProps["values"]>) => void;
}

export function SettingsCard({ encoders, values, onChange }: SettingsCardProps) {
  const selectedEncoder = encoders.find((encoder) => encoder.name === values.encoderName);
  const encoderOptions = encoders.map(({ name, label }) => ({ value: name, label }));

  return (
    <section className="card">
      <h2>Settings</h2>
      <SelectField label="Encoder" value={values.encoderName} options={encoderOptions}
        onChange={(encoderName) => onChange({ encoderName })} />
      <RateControl supportsQuality={selectedEncoder?.supportsQuality ?? false} values={values}
        onChange={onChange} />
      <SelectField label="FPS" value={values.fps} options={FPS_OPTIONS}
        onChange={(fps) => onChange({ fps })} />
    </section>
  );
}
