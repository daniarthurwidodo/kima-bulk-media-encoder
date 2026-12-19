import { motion } from "motion/react";
import {
  BITRATE_OPTIONS,
  QUALITY_OPTIONS,
  RATE_MODES,
} from "../../../../../shared/encoding-options";
import { SelectField } from "../../../components/SelectField";
import { useFormStore } from "../stores/form-store";
import "./RateControl.css";

const RATE_MODE_LABELS = [
  { mode: RATE_MODES.QUALITY, label: "Compression level" },
  { mode: RATE_MODES.BITRATE, label: "Fixed bitrate" },
];

export function RateControl({ supportsQuality }: { supportsQuality: boolean }) {
  const { rateMode, quality, bitrateKbps, update } = useFormStore();
  const activeMode = supportsQuality ? rateMode : RATE_MODES.BITRATE;

  return (
    <>
      <fieldset>
        <legend>Size control</legend>
        <div className="segmented">
          {RATE_MODE_LABELS.map(({ mode, label }) => (
            <label key={mode}>
              {activeMode === mode && (
                <motion.span className="segment-thumb" layoutId="segment-thumb" />
              )}
              <input
                type="radio"
                name="rateMode"
                checked={activeMode === mode}
                disabled={mode === RATE_MODES.QUALITY && !supportsQuality}
                onChange={() => update({ rateMode: mode })}
              />
              <span className="segment-text">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {activeMode === RATE_MODES.QUALITY ? (
        <SelectField label="Compression" value={quality} options={QUALITY_OPTIONS}
          onChange={(value) => update({ quality: value })} />
      ) : (
        <SelectField label="Bitrate" value={bitrateKbps} options={BITRATE_OPTIONS}
          onChange={(value) => update({ bitrateKbps: value })} />
      )}
    </>
  );
}
