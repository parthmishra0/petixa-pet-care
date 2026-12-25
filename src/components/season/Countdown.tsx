'use client';
import { useEffect, useState } from 'react';

const parts = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hours'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'sec']] as const;
};

/** Time left until `to`. `now` is the server's clock, so the first paint already shows the right numbers. */
export default function Countdown({ to, now }: { to: number; now: number }) {
  const [t, setT] = useState(now);
  useEffect(() => {
    const tick = () => setT(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  if (t >= to) return null;
  return (
    <span className="inline-flex items-baseline gap-2.5 tabular-nums" role="timer" aria-live="off">
      {parts(to - t).map(([n, unit]) => <span key={unit}><b className="font-extrabold">{String(n).padStart(2, '0')}</b> {unit}</span>)}
    </span>
  );
}
