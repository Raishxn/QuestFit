"use client";

import { create } from "zustand";

type ThemeMode = "dark" | "light";
type ThemeColor = "red" | "orange" | "gold";

interface ThemeState {
  mode: ThemeMode;
  color: ThemeColor;
  theme: string;
  setMode: (mode: ThemeMode) => void;
  setColor: (color: ThemeColor) => void;
  setTheme: (mode: ThemeMode, color: ThemeColor) => void;
}

function buildTheme(mode: ThemeMode, color: ThemeColor): string {
  return `${mode}-${color}`;
}

function applyTheme(theme: string) {
  if (typeof window !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("qf-theme", theme);
  }
}

// Debounced server sync
let syncTimeout: ReturnType<typeof setTimeout> | null = null;

function syncThemeToServer(theme: string) {
  if (syncTimeout) clearTimeout(syncTimeout);
  syncTimeout = setTimeout(async () => {
    try {
      await fetch("/api/users/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences: { theme } }),
      });
    } catch {
      // Silently fail — theme is persisted in localStorage
    }
  }, 1000);
}

function getInitialState(): { mode: ThemeMode; color: ThemeColor; theme: string } {
  if (typeof window === "undefined") {
    return { mode: "dark", color: "red", theme: "dark-red" };
  }

  const saved = localStorage.getItem("qf-theme") || "dark-red";
  const [mode, color] = saved.split("-") as [ThemeMode, ThemeColor];
  return { mode: mode || "dark", color: color || "red", theme: saved };
}

export const useThemeStore = create<ThemeState>((set) => ({
  ...getInitialState(),

  setMode: (mode) =>
    set((state) => {
      const theme = buildTheme(mode, state.color);
      applyTheme(theme);
      syncThemeToServer(theme);
      return { mode, theme };
    }),

  setColor: (color) =>
    set((state) => {
      const theme = buildTheme(state.mode, color);
      applyTheme(theme);
      syncThemeToServer(theme);
      return { color, theme };
    }),

  setTheme: (mode, color) =>
    set(() => {
      const theme = buildTheme(mode, color);
      applyTheme(theme);
      syncThemeToServer(theme);
      return { mode, color, theme };
    }),
}));
