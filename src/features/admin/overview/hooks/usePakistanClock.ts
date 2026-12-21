"use client";

import { useEffect, useState } from "react";

const dateFormatter = new Intl.DateTimeFormat(
  "en-GB",
  {
    timeZone: "Asia/Karachi",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }
);

const timeFormatter = new Intl.DateTimeFormat(
  "en-GB",
  {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }
);

export function usePakistanClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());

    const initial = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);

    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  return {
    date: now ? dateFormatter.format(now) : "Loading date",
    time: now ? timeFormatter.format(now) : "--:--:--",
    timezone: "PKT / UTC+5",
  };
}