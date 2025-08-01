import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: Date;
}

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex justify-center items-center space-x-6 mb-4">
      <div className="text-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          {timeLeft.days.toString().padStart(2, '0')}
        </div>
        <div className="text-xs text-gray-400 uppercase tracking-wide">Days</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          {timeLeft.hours.toString().padStart(2, '0')}
        </div>
        <div className="text-xs text-gray-400 uppercase tracking-wide">Hours</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-cyan-400 font-orbitron">
          {timeLeft.minutes.toString().padStart(2, '0')}
        </div>
        <div className="text-xs text-gray-400 uppercase tracking-wide">Minutes</div>
      </div>
    </div>
  );
};

export default CountdownTimer;
