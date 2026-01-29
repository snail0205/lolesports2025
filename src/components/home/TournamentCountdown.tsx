import { useState, useEffect } from 'react';
import { Timer } from 'lucide-react';

export function TournamentCountdown() {
  // Target: First Stand 2026 (March 10, 2026)
  const targetDate = new Date('2026-03-16T00:00:00');
  
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +targetDate - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-full text-primary animate-pulse">
          <Timer className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-lg leading-none">First Stand 2026</h3>
          <p className="text-xs text-muted-foreground mt-1">Global Tournament Begins In:</p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-center">
        <div>
          <div className="text-2xl font-mono font-bold">{timeLeft.days}</div>
          <div className="text-[10px] uppercase text-muted-foreground font-bold">Days</div>
        </div>
        <div className="text-xl font-bold text-muted-foreground pb-4">:</div>
        <div>
          <div className="text-2xl font-mono font-bold">{String(timeLeft.hours).padStart(2, '0')}</div>
          <div className="text-[10px] uppercase text-muted-foreground font-bold">Hrs</div>
        </div>
        <div className="text-xl font-bold text-muted-foreground pb-4">:</div>
        <div>
          <div className="text-2xl font-mono font-bold">{String(timeLeft.minutes).padStart(2, '0')}</div>
          <div className="text-[10px] uppercase text-muted-foreground font-bold">Mins</div>
        </div>
        <div className="text-xl font-bold text-muted-foreground pb-4">:</div>
        <div>
          <div className="text-2xl font-mono font-bold text-primary">{String(timeLeft.seconds).padStart(2, '0')}</div>
          <div className="text-[10px] uppercase text-muted-foreground font-bold">Secs</div>
        </div>
      </div>
    </div>
  );
}
