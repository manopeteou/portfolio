"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;
let currentTime = "--:--";

function updateTime(): void {
  currentTime = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lome",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (!timer) {
    updateTime();
    timer = setInterval(updateTime, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

function getSnapshot(): string {
  return currentTime;
}

function getServerSnapshot(): string {
  return "--:--";
}

export function LocalClock() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return <time aria-label={`Local time in Lomé: ${time}`}>{time}</time>;
}
