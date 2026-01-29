import { matches, teams } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function MatchList() {
  const getTeam = (id: string) => teams.find(t => t.id === id);

  const statusColors = {
    scheduled: "bg-zinc-500",
    live: "bg-red-600 animate-pulse",
    completed: "bg-zinc-800"
  };

  const sortedMatches = [...matches].sort((a, b) => {
    // Live matches first, then scheduled (soonest first), then completed (most recent first)
    if (a.status === 'live' && b.status !== 'live') return -1;
    if (b.status === 'live' && a.status !== 'live') return 1;
    if (a.status === 'scheduled' && b.status === 'completed') return -1;
    if (b.status === 'scheduled' && a.status === 'completed') return 1;
    
    return new Date(a.startTime).getTime() - new Date(b.startTime).getTime();
  });

  const getBadgeStyle = (tournamentId: string) => {
    switch (tournamentId) {
      case 'first-stand':
        return 'bg-[#cd7f32] text-black border-transparent hover:bg-[#cd7f32]/90'; // Bronze
      case 'msi':
        return 'bg-[#c0c0c0] text-black border-transparent hover:bg-[#c0c0c0]/90'; // Silver
      case 'ewc':
        return 'bg-[#52f5c8] text-black border-transparent hover:bg-[#52f5c8]/90'; // Custom Green
      case 'worlds':
        return 'bg-[#ffd700] text-black border-transparent hover:bg-[#ffd700]/90'; // Gold
      default:
        return '';
    }
  };

  return (
    <div className="space-y-4 mt-8">
      <div>
        <h3 className="text-xl font-bold px-1">Key Matches Finals</h3>
        <p className="text-sm text-muted-foreground px-1 mt-1">(Note: Start time is Beijing time.)</p>
      </div>
      <div className="space-y-2">
        {sortedMatches.map((match) => {
          const team1 = getTeam(match.team1Id);
          const team2 = getTeam(match.team2Id);
          const matchDate = new Date(match.startTime);
          
          // Fallback for missing teams
          const t1Name = team1?.name || match.team1Id.toUpperCase();
          const t2Name = team2?.name || match.team2Id.toUpperCase();
          const t1Logo = team1?.logo;
          const t2Logo = team2?.logo;

          const badgeStyle = getBadgeStyle(match.tournamentId);

          return (
            <div key={match.id} className="bg-card border border-border/50 hover:border-border transition-colors rounded-lg p-4 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-[100px]">
                 <div className={cn("w-2 h-2 rounded-full", statusColors[match.status as keyof typeof statusColors] || "bg-zinc-500")} />
                 <span className="text-sm font-semibold uppercase text-muted-foreground">
                   {match.status === 'live' ? 'LIVE' : match.status}
                 </span>
                 <span className="text-xs text-muted-foreground">
                   {matchDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                 </span>
              </div>

              <div className="flex items-center flex-1 justify-center gap-8">
                <div className="flex items-center gap-3 flex-1 justify-end">
                  <span className="font-bold text-right hidden md:block">{t1Name}</span>
                  <span className="font-bold md:hidden">{team1?.slug?.toUpperCase() || match.team1Id}</span>
                  {t1Logo ? (
                    <img src={t1Logo} alt={t1Name} className="w-10 h-10 object-contain" />
                  ) : (
                    <div className="w-10 h-10 bg-zinc-800 rounded-full" />
                  )}
                </div>

                <div className="flex flex-col items-center min-w-[60px]">
                  {match.status === 'completed' || match.status === 'live' ? (
                    <div className="text-2xl font-black tracking-widest">
                      {match.team1Score} : {match.team2Score}
                    </div>
                  ) : (
                    <div className="text-xl font-bold text-muted-foreground">VS</div>
                  )}
                  <div className="text-xs text-muted-foreground mt-1">BO{match.bo}</div>
                </div>

                <div className="flex items-center gap-3 flex-1 justify-start">
                  {t2Logo ? (
                    <img src={t2Logo} alt={t2Name} className="w-10 h-10 object-contain" />
                  ) : (
                    <div className="w-10 h-10 bg-zinc-800 rounded-full" />
                  )}
                  <span className="font-bold text-left hidden md:block">{t2Name}</span>
                  <span className="font-bold md:hidden">{team2?.slug?.toUpperCase() || match.team2Id}</span>
                </div>
              </div>

              <div className="min-w-[100px] flex justify-end">
                <Badge 
                  variant={badgeStyle ? "default" : "outline"} 
                  className={cn("uppercase text-xs", badgeStyle)}
                >
                  {match.tournamentId}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
