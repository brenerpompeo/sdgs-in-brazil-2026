import React, { useEffect, useState } from 'react';
import { useI18n } from '../i18n/LanguageProvider';

interface CountdownProps {
  /** ISO com fuso. O componente pai só o monta se a data estiver no futuro. */
  startsAt: string;
}

const MS = { day: 86_400_000, hour: 3_600_000, minute: 60_000, second: 1_000 };

function remaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / MS.day),
    hours: Math.floor((diff % MS.day) / MS.hour),
    minutes: Math.floor((diff % MS.hour) / MS.minute),
    seconds: Math.floor((diff % MS.minute) / MS.second),
    done: diff === 0,
  };
}

const Box = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center px-4 sm:px-6 py-3.5 sm:py-4 bg-white/[0.04] backdrop-blur-xl border border-white/15 rounded-2xl min-w-[72px] sm:min-w-[104px] shadow-2xl">
    <span className="text-3xl sm:text-5xl font-extrabold font-mono tracking-tight text-white leading-none tabular-nums">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-[10px] sm:text-xs font-bold text-white/60 tracking-widest uppercase mt-2.5 font-mono">
      {label}
    </span>
  </div>
);

/** Contagem regressiva. Some sozinha ao chegar a zero — nunca exibe "00:00:00:00". */
export const Countdown: React.FC<CountdownProps> = ({ startsAt }) => {
  const { t } = useI18n();
  const target = new Date(startsAt).getTime();
  const [time, setTime] = useState(() => remaining(target));

  useEffect(() => {
    const id = window.setInterval(() => setTime(remaining(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (time.done) return null;

  return (
    <div className="mb-8 w-full" role="timer" aria-label={t.hero.countdownLabel}>
      <p className="text-[11px] sm:text-xs font-bold text-white/60 tracking-[0.3em] uppercase mb-4 font-mono">
        {t.hero.countdownLabel}
      </p>
      <div className="flex gap-2 sm:gap-4 justify-center flex-wrap" aria-hidden="true">
        <Box value={time.days} label={t.hero.days} />
        <Box value={time.hours} label={t.hero.hours} />
        <Box value={time.minutes} label={t.hero.minutes} />
        <Box value={time.seconds} label={t.hero.seconds} />
      </div>
    </div>
  );
};
