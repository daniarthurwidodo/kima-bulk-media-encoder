import {
  BITRATE_OPTIONS,
  QUALITY_OPTIONS,
  RATE_MODES,
  type RateMode,
} from "../../shared/encoding-options";
import { SelectField } from "./SelectField";

interface RateControlProps {
  supportsQuality: boolean;
  values: { rateMode: RateMode; quality: string; bitrateKbps: string };
  onChange: (changes: Partial<RateControlProps["values"]>) => void;
}

const RATE_MODE_LABELS = [
  { mode: RATE_MODES.QUALITY, label: "Compression level" },
  { mode: RATE_MODES.BITRATE, label: "Fixed bitrate" },
];

export function RateControl({ supportsQuality, values, onChange }: RateControlProps) {
  const activeMode = supportsQuality ? values.rateMode : RATE_MODES.BITRATE;

  return (
    <>
      <fieldset>
        <legend>Size control</legend>
        <div className="segmented">
          {RATE_MODE_LABELS.map(({ mode, label }) => (
            <label key={mode}>
              <input
                type="radio"
                name="rateMode"
                checked={activeMode === mode}
                disabled={mode === RATE_MODES.QUALITY && !supportsQuality}
                onChange={() => onChange({ rateMode: mode })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      {activeMode === RATE_MODES.QUALITY ? (
        <SelectField label="Compression" value={values.quality} options={QUALITY_OPTIONS}
          onChange={(quality) => onChange({ quality })} />
      ) : (
        <SelectField label="Bitrate" value={values.bitrateKbps} options={BITRATE_OPTIONS}
          onChange={(bitrateKbps) => onChange({ bitrateKbps })} />
      )}
    </>
  );
}
