import { useState, useEffect } from 'react';
import { Lightbulb, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const facts = [
  "Deft didn't retire after promoting 'Last Dance' in S12; he played for another two years.",
  "Every time Peaunt makes it to Worlds, LCK wins.",
  "The most picked champion in S15 was Xin Zhao, with 29 games played, while the most banned champion was Yuna.",
  "Even with half his accolades, Faker is still the GOAT.",
  "TheShy is the most overrated player.",
  "IG is the only team officially ranked in the top 17 by League of Legends.",
  "To date, no team has achieved the 'Golden Road'.",
  "ZOFGK is the five-man team with the highest win rate in Worlds history.",
  "Faker's BO5 win rate against LPL teams at Worlds is still 100%, with a record of 13-0.",
  "BeryL is the only player to win multiple World Championships without ever playing for T1."
];

export function Trivia() {
  const [fact, setFact] = useState("");
  const [isRotating, setIsRotating] = useState(false);

  const getRandomFact = () => {
    setIsRotating(true);
    const randomIndex = Math.floor(Math.random() * facts.length);
    setFact(facts[randomIndex]);
    setTimeout(() => setIsRotating(false), 500);
  };

  useEffect(() => {
    getRandomFact();
  }, []);

  return (
    <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-indigo-400">
          <Lightbulb className="w-5 h-5" />
          <h3 className="font-bold text-lg">Daily Trivia</h3>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 hover:bg-indigo-500/20 text-indigo-400"
          onClick={getRandomFact}
        >
          <RefreshCw className={`w-4 h-4 ${isRotating ? 'animate-spin' : ''}`} />
        </Button>
      </div>
      
      <div className="flex-1 flex items-center justify-center text-center">
        <p className="text-lg font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-500 key={fact}">
          "{fact}"
        </p>
      </div>
      
      <div className="mt-4 text-center">
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">
          Did You Know?
        </span>
      </div>
    </div>
  );
}
