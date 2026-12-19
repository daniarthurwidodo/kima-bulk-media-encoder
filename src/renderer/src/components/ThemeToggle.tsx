import { motion } from "motion/react";
import { TiWeatherNight, TiWeatherSunny } from "react-icons/ti";
import { THEMES, useTheme } from "../hooks/use-theme";
import "./ThemeToggle.css";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === THEMES.DARK;
  const Icon = isDark ? TiWeatherSunny : TiWeatherNight;
  const label = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button type="button" className="theme-toggle" aria-label={label} title={label}
      onClick={toggleTheme}>
      <motion.span key={theme} initial={{ rotate: -45, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}>
        <Icon aria-hidden />
      </motion.span>
    </button>
  );
}
