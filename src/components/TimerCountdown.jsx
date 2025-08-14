"use client";

import { useEffect, useRef, useState } from "react";

export default function TimerCountdown({ deadlineMs, onExpire }) {
  const [remaining, setRemaining] = useState(() => Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000)));
  const expiredRef = useRef(false);

  useEffect(() => {
    const tick = () => {
      const secs = Math.max(0, Math.floor((deadlineMs - Date.now()) / 1000));
      setRemaining(secs);
      if (secs === 0 && !expiredRef.current) {
        expiredRef.current = true;
        onExpire?.();
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadlineMs, onExpire]);

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <div className="flex items-center justify-between rounded border border-black/10 dark:border-white/10 px-3 py-2">
      <span className="text-sm opacity-70">Time left</span>
      <span className={`tabular-nums font-semibold ${remaining <= 30 ? "text-red-600" : ""}`}>
        {mm}:{ss}
      </span>
    </div>
  );
}
