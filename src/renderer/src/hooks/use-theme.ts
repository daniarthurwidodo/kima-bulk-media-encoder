import { useEffect, useState } from "react";

export const THEMES = { LIGHT: "light", DARK: "dark" } as const;
export type Theme = (typeof THEMES)[keyof typeof THEMES];

const THEME_STORAGE_KEY = "theme";

// Anything other than a saved "dark" means light, the default.
function readSavedTheme(): Theme {
  return localStorage.getItem(THEME_STORAGE_KEY) === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT;
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readSavedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK));

  return { theme, toggleTheme };
}
