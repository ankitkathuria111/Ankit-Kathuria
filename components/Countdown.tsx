
import React, { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const Countdown: React.FC<{ targetDate: string }> = ({ targetDate }) => {
  const calculateTimeLeft = (): TimeLeft | null => {
    const difference = +new Date(targetDate) - +new Date();
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return null;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  if (!timeLeft) {
    return <div className="text-center text-xl font-bold text-green-600">Good Luck!</div>;
  }

  const timeParts = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center space-x-2 md:space-x-4">
      {timeParts.map((part, index) => (
        <div key={part.label} className="flex items-center">
          <div className="flex flex-col items-center">
            <span className="text-xl md:text-3xl font-bold text-slate-700">{part.value.toString().padStart(2, '0')}</span>
            <span className="text-xs md:text-sm text-slate-500 uppercase">{part.label}</span>
          </div>
          {index < timeParts.length - 1 && <span className="text-xl md:text-3xl font-light text-slate-400 mx-1 md:mx-2">:</span>}
        </div>
      ))}
    </div>
  );
};

export default Countdown;
