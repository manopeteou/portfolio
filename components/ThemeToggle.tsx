"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground outline-none transition-colors hover:border-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {mounted ? (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ opacity: 0, rotate: reduceMotion ? 0 : -35, scale: reduceMotion ? 1 : 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: reduceMotion ? 0 : 35, scale: reduceMotion ? 1 : 0.8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="inline-flex"
          >
            {isDark ? (
              <Moon aria-hidden="true" className="size-4 text-gold" />
            ) : (
              <Sun aria-hidden="true" className="size-4 text-gold" />
            )}
          </motion.span>
        </AnimatePresence>
      ) : (
        <span aria-hidden="true" className="size-4" />
      )}
    </button>
  );
}
