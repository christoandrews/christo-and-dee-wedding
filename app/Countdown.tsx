"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const WEDDING_DATE = new Date("2028-06-10T15:00:00+10:00").getTime();

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = WEDDING_DATE - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-12 grid w-full max-w-lg grid-cols-4 gap-3 sm:gap-5">
      {[
        { label: "Days", value: timeLeft ? timeLeft.days : "—" },
        { label: "Hours", value: timeLeft ? timeLeft.hours : "—" },
        { label: "Mins", value: timeLeft ? timeLeft.minutes : "—" },
        { label: "Secs", value: timeLeft ? timeLeft.seconds : "—" },
      ].map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-white/10 bg-white/5 px-2 py-4 backdrop-blur-sm"
        >
          <div className="font-[family-name:var(--font-playfair)] text-2xl font-medium text-white sm:text-4xl">
            {item.value}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#B8BCC4]">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}