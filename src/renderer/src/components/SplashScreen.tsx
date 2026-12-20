import { motion } from "motion/react";
import { TiVideo } from "react-icons/ti";
import "./SplashScreen.css";

const PULSE_SECONDS = 1.6;
const SWEEP_SECONDS = 1.1;

const PULSE = {
  animate: { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] },
  transition: { duration: PULSE_SECONDS, repeat: Infinity, ease: "easeInOut" as const },
};

// The bar is a third of the track, so it travels from fully left of it to fully right.
const SWEEP = {
  animate: { x: ["-100%", "300%"] },
  transition: { duration: SWEEP_SECONDS, repeat: Infinity, ease: "easeInOut" as const },
};

export function SplashScreen() {
  return (
    <motion.div className="splash" role="status" aria-label="Loading"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="splash-logo" {...PULSE}>
        <TiVideo aria-hidden />
      </motion.div>
      <p className="splash-title">Kima Bulk Media Encoder</p>
      <div className="splash-track">
        <motion.div className="splash-bar" {...SWEEP} />
      </div>
      <p className="muted">Checking available encoders…</p>
    </motion.div>
  );
}
