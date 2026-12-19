import { motion } from "motion/react";
import type { ReactNode } from "react";
import { CARD_ENTER } from "./motion-presets";
import "./Card.css";

export function Card({ children }: { children: ReactNode }) {
  return (
    <motion.section className="card" {...CARD_ENTER}>
      {children}
    </motion.section>
  );
}
