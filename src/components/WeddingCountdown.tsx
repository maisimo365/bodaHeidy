"use client";

import { useEffect, useState } from "react";

const WEDDING_TARGET_MS = new Date(2027, 0, 23, 17, 0, 0).getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeRemaining(nowMs: number): TimeRemaining {
  const diff = Math.max(0, WEDDING_TARGET_MS - nowMs);
  const totalSeconds = Math.floor(diff / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, "0");
}

export function WeddingCountdown() {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const update = () => setRemaining(getTimeRemaining(Date.now()));
    const initTimeout = setTimeout(update, 0);
    const interval = setInterval(update, 1000);

    return () => {
      clearTimeout(initTimeout);
      clearInterval(interval);
    };
  }, []);

  const items = [
    { label: "Días", value: remaining ? String(remaining.days) : "--" },
    { label: "Horas", value: remaining ? padTwo(remaining.hours) : "--" },
    { label: "Min", value: remaining ? padTwo(remaining.minutes) : "--" },
    { label: "Seg", value: remaining ? padTwo(remaining.seconds) : "--" },
  ];

  return (
    <div
      aria-label="Cuenta regresiva para la boda"
      className="relative z-20 mt-6 flex flex-col items-center sm:mt-8"
    >
      <p className="font-serif text-[10px] uppercase tracking-[0.22em] text-navy-soft/80 sm:text-xs">
        Faltan
      </p>

      <div className="mt-2 grid grid-cols-4 items-center divide-x divide-gold/60 border-y border-gold/60 py-2 sm:mt-2.5 sm:py-2.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex min-w-[3.75rem] flex-col items-center px-2.5 sm:min-w-[5rem] sm:px-4"
          >
            <span className="font-serif text-xl leading-none tabular-nums text-navy sm:text-3xl">
              {item.value}
            </span>
            <span className="mt-1 font-serif text-[9px] uppercase tracking-[0.18em] text-navy-soft/80 sm:text-[11px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
