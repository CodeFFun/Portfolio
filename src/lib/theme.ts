import { useSyncExternalStore } from "react";
import { ACCENTS, SCHEMES, STORAGE_KEY } from "./theme-script";

export { ACCENTS, SCHEMES };
export type Scheme = (typeof SCHEMES)[number];
export type Accent = (typeof ACCENTS)[number];
export type ThemeState = { scheme: Scheme; accent: Accent; bg: boolean };

const DEFAULT: ThemeState = { scheme: "tokyonight", accent: "orange", bg: false };

let state: ThemeState | null = null;
const listeners = new Set<() => void>();

function read(): ThemeState {
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const base: ThemeState = { ...DEFAULT, scheme: prefersLight ? "dawn" : DEFAULT.scheme };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<ThemeState> | null;
    if (!saved) return base;
    return {
      scheme: SCHEMES.includes(saved.scheme as Scheme) ? (saved.scheme as Scheme) : base.scheme,
      accent: ACCENTS.includes(saved.accent as Accent) ? (saved.accent as Accent) : base.accent,
      bg: saved.bg === true,
    };
  } catch {
    return base;
  }
}

function apply(s: ThemeState) {
  const el = document.documentElement;
  el.dataset.scheme = s.scheme;
  el.style.setProperty("--accent", `var(--${s.accent})`);
}

function getSnapshot() {
  return (state ??= read());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setTheme(patch: Partial<ThemeState>) {
  state = { ...getSnapshot(), ...patch };
  apply(state);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage blocked (private mode); the theme still applies for this visit.
  }
  listeners.forEach((l) => l());
}

export function useTheme() {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT);
}
