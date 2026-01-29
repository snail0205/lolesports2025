import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { teams } from '@/data/mockData';

export function FanVote() {
  const [voted, setVoted] = useState<string | null>(null);
  
  // Mock voting data for Spring Split favorites
  // Only taking LCK/LPL top teams for this example
  const options = [
    { id: 't1', teamId: 't1', percent: 25 },
    { id: 'geng', teamId: 'geng', percent: 60 },
    { id: 'kt', teamId: 'kt', percent: 5 },
    { id: 'hle', teamId: 'hle', percent: 10 },
  ];

  const handleVote = (id: string) => {
    setVoted(id);
  };

  const getTeamName = (id: string) => teams.find(t => t.id === id)?.name || id.toUpperCase();

  return (
    <div className="bg-card border rounded-xl p-6 h-full">
      <h3 className="font-bold text-lg mb-2">Fan Vote</h3>
      <p className="text-sm text-muted-foreground mb-4">Who will win the 2026 Spring Split?</p>

      <div className="space-y-3">
        {options.map((option) => (
          <div key={option.id} className="relative">
            {voted ? (
              <div className="relative h-10 w-full bg-accent/30 rounded-md overflow-hidden flex items-center px-3">
                <div 
                  className={cn("absolute inset-y-0 left-0 bg-primary/20 transition-all duration-1000", voted === option.id && "bg-primary/40")} 
                  style={{ width: `${option.percent}%` }}
                />
                <div className="relative z-10 flex justify-between w-full text-sm font-medium">
                  <span>{getTeamName(option.teamId)}</span>
                  <span>{option.percent}%</span>
                </div>
              </div>
            ) : (
              <Button 
                variant="outline" 
                className="w-full justify-between hover:border-primary/50 hover:text-primary transition-all"
                onClick={() => handleVote(option.id)}
              >
                {getTeamName(option.teamId)}
                <span className="text-xs text-muted-foreground">Vote</span>
              </Button>
            )}
          </div>
        ))}
      </div>
      {voted && (
        <p className="text-xs text-center text-muted-foreground mt-4 animate-in fade-in">
          Thanks for voting!
        </p>
      )}
    </div>
  );
}
