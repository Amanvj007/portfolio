"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./Icons";

function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return null;
}

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = () => {
    const nextDark = !(isDark ?? true);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  };

  const label = isDark === null ? "Theme" : isDark ? "Light" : "Dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 bg-white/90 px-3 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-emerald-500/70 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
    >
      {isDark === null ? (
        <span className="h-3.5 w-3.5" aria-hidden="true" />
      ) : isDark ? (
        <SunIcon className="h-3.5 w-3.5 text-amber-400" />
      ) : (
        <MoonIcon className="h-3.5 w-3.5 text-sky-600" />
      )}
      <span>{label}</span>
    </button>
  );
}
