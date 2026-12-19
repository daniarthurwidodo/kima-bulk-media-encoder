import { motion } from "motion/react";
import "./ProgressBar.css";

const FULL_PERCENT = 100;

export function ProgressBar({ label, percent }: { label: string; percent: number }) {
  return (
    <div className="progress-bar" role="progressbar" aria-label={label}
      aria-valuemin={0} aria-valuemax={FULL_PERCENT} aria-valuenow={Math.round(percent)}>
      <motion.div className="progress-fill" initial={{ scaleX: 0 }}
        animate={{ scaleX: percent / FULL_PERCENT }} />
    </div>
  );
}
