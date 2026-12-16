import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { darkColors, lightColors } from "./theme";

const THEME_STORAGE_KEY = "evstations-theme";

export type AppThemeColors = typeof darkColors;

interface ThemeContextValue {
  isDark: boolean;
  colors: AppThemeColors;
  toggleTheme: () => void;
  setIsDark: (dark: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: true,
  colors: darkColors,
  toggleTheme: () => {},
  setIsDark: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDarkState] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((val) => {
        if (!mounted) return;
        if (val === "light") setIsDarkState(false);
        else if (val === "dark") setIsDarkState(true);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const setIsDark = (dark: boolean) => {
    setIsDarkState(dark);
    AsyncStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light").catch(() => {});
  };

  const toggleTheme = () => {
    setIsDarkState((prev) => {
      const next = !prev;
      AsyncStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light").catch(() => {});
      return next;
    });
  };

  const value = useMemo<ThemeContextValue>(
    () => ({
      isDark,
      colors: isDark ? darkColors : lightColors,
      toggleTheme,
      setIsDark,
    }),
    [isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
