"use client";

import React, { useState, useEffect } from "react";
import { Timer } from "lucide-react";

const CountdownTimer: React.FC = () => {
  const getTargetDate = () => {
    const currentYear = new Date().getFullYear();
    let target = new Date(`June 20, ${currentYear} 10:00:00 GMT-0500`);
    if (new Date() > target) {
      target = new Date(`June 20, ${currentYear + 1} 10:00:00 GMT-0500`);
    }
    return target;
  };

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = getTargetDate();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = target.getTime() - now;

      if (difference <= 0) {
        clearInterval(interval);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeItems = [
    { label: "Días", value: timeLeft.days },
    { label: "Horas", value: timeLeft.hours },
    { label: "Minutos", value: timeLeft.minutes },
    { label: "Segundos", value: timeLeft.seconds },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white border border-amber-200 rounded-2xl max-w-lg mx-auto shadow-sm">
      <div className="flex items-center gap-2 mb-3 text-amber-700 font-mono text-xs uppercase tracking-wider font-semibold">
        <Timer className="w-4 h-4 text-amber-500 animate-pulse" />
        <span>Faltan muy pocos cupos • Comienza en:</span>
      </div>

      <div className="grid grid-cols-4 gap-3 w-full">
        {timeItems.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center bg-neutral-50 border border-neutral-200 rounded-xl p-3 shadow-sm relative group overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
            <span className="text-2xl md:text-3xl font-serif font-black text-amber-600 tracking-tight">
              {String(item.value).padStart(2, "0")}
            </span>
            <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 mt-1">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;