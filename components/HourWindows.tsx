"use client";

import { useEffect, useState } from "react";

const hour12 = (h: number) => `${h % 12 || 12} ${h < 12 ? "am" : "pm"}`;

/** A Hawa Mahal style facade: 24 windows, one per hour, each a way to book that hour. */
export function HourWindows() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const read = () =>
      setNow(Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date())));
    read();
    const timer = setInterval(read, 60_000);
    return () => clearInterval(timer);
  }, []);

  const pick = (h: number) => {
    window.dispatchEvent(new CustomEvent("lux:hour", { detail: `${String(h).padStart(2, "0")}:00` }));
  };

  return (
    <div className="facade" role="group" aria-label="Choose an hour to book">
      {Array.from({ length: 24 }, (_, h) => (
        <a key={h} href="#book" onClick={() => pick(h)} className={`window sky-${h}${now === h ? " lit" : ""}`} aria-label={`Book for ${hour12(h)}${now === h ? ", the current hour in Jaipur" : ""}`}>
          <span>{hour12(h)}</span>
          {now === h && <small>Now</small>}
        </a>
      ))}
    </div>
  );
}
