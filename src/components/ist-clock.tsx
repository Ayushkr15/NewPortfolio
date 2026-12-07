"use client";

import { useSyncExternalStore } from "react";

type ClockTime = {
  /** Compact HH:mm display in IST. */
  display: string;
  /** Machine-readable datetime for the <time> element. */
  iso: string;
};

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

// Cache per minute so getSnapshot returns a stable reference between calls.
let cachedMinute = -1;
let cachedTime: ClockTime | null = null;

function getSnapshot(): ClockTime | null {
  const now = Date.now();
  const minute = Math.floor(now / 60_000);
  if (minute !== cachedMinute) {
    const date = new Date(now);
    cachedMinute = minute;
    cachedTime = {
      display: formatter.format(date),
      iso: date.toISOString(),
    };
  }
  return cachedTime;
}

/** Server snapshot: no time yet, the caller renders its fallback. */
function getServerSnapshot(): ClockTime | null {
  return null;
}

function subscribe(onStoreChange: () => void) {
  let timeout: ReturnType<typeof setTimeout>;
  const schedule = () => {
    // Fire just past the next minute boundary, then re-arm.
    const delay = 60_000 - (Date.now() % 60_000) + 50;
    timeout = setTimeout(() => {
      onStoreChange();
      schedule();
    }, delay);
  };
  schedule();
  return () => clearTimeout(timeout);
}

export function IstClock({
  label,
  fallback,
}: {
  label: string;
  fallback: string;
}) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!time) {
    return <span>{fallback}</span>;
  }

  return (
    <span>
      {/* No aria-live: the clock must stay out of screen-reader announcements. */}
      <span className="sr-only">{label}: </span>
      <time dateTime={time.iso}>
        {time.display} {fallback}
      </time>
    </span>
  );
}
