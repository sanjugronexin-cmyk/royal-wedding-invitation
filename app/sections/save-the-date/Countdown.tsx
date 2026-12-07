"use client";

import { useEffect, useState } from "react";
import styles from "./SaveTheDate.module.css";

const units = [
  { label: "Days", seconds: 86_400 },
  { label: "Hours", seconds: 3_600, limit: 24 },
  { label: "Minutes", seconds: 60, limit: 60 },
  { label: "Seconds", seconds: 1, limit: 60 },
];

export default function Countdown({ timestamp }: { timestamp: number | null }) {
  const [time, setTime] = useState<{ seconds: number; elapsed: boolean } | null>(null);

  useEffect(() => {
    if (timestamp === null) return;
    const tick = () => {
      const difference = Date.now() - timestamp;
      const elapsed = difference >= 0;
      const milliseconds = Math.abs(difference);
      const seconds = elapsed ? Math.floor(milliseconds / 1000) : Math.ceil(milliseconds / 1000);
      setTime({ seconds, elapsed });
      const remainder = milliseconds % 1000;
      timer = window.setTimeout(tick, elapsed ? 1000 - remainder : remainder || 1000);
    };
    let timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, [timestamp]);

  return (
    <>
      <p className={styles.countdownTitle} data-scroll-reveal="1">
        {time?.elapsed ? "Time Since the Ceremony" : "The Countdown Begins"}
      </p>
      <ul
        className={styles.countdown}
        aria-label={time?.elapsed ? "Time elapsed since the ceremony" : "Wedding countdown"}
        data-scroll-reveal="2"
      >
        {units.map(({ label, seconds, limit }) => {
          const count = time === null ? null : Math.floor(time.seconds / seconds);
          const value = count === null ? null : (limit ? count % limit : count);
          return (
            <li key={label}>
              <span className={styles.count} aria-label={value === null ? "Hidden until the date is revealed" : undefined}>
                {value === null ? "\u2014" : String(value).padStart(2, "0")}
              </span>
              <span className={styles.unit}>{label}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}
