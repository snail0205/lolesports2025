import { cn } from '@/lib/utils';
import { teams } from '@/data/mockData';

export function NewsSidebar({ className }: { className?: string }) {
  // Mock data based on User Image 4
  const rankings = [
    { rank: 1, teamId: 't1', score: 1662, record: '39-18 (.684)' },
    { rank: 2, teamId: 'geng', score: 1631, record: '46-8 (.852)' },
    { rank: 3, teamId: 'kt', score: 1596, record: '27-23 (.540)' }, // Assuming KT exists in mockData or fallback
    { rank: 4, teamId: 'hle', score: 1595, record: '39-17 (.696)' }, // Assuming HLE exists
  ];

  const getTeam = (id: string) => teams.find(t => t.id === id) || { name: id.toUpperCase(), logo: '', region: 'LCK' };

  return (
    <div className={cn("flex flex-col w-full lg:w-96 shrink-0 gap-6", className)}>
      
      {/* Power Rankings Table (Top) */}
      <div className="bg-card rounded-xl border p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">Global Power Rankings</h3>
          <span className="text-xs text-muted-foreground">Updated</span>
        </div>
        <div className="space-y-1">
           <div className="grid grid-cols-[1.5fr_1.5fr_1.5fr] text-xs text-muted-foreground px-2 mb-2 font-semibold">
             <div>Rank/Team</div>
             <div className="text-center">Score</div>
             <div className="text-right">W/L</div>
           </div>
           {rankings.map((item) => {
             const team = getTeam(item.teamId);
             return (
                <div key={item.teamId} className="grid grid-cols-[1.5fr_1.5fr_1.5fr] items-center text-sm p-2 hover:bg-accent rounded-md cursor-pointer transition-colors">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className="font-bold text-xl w-6 shrink-0">{item.rank}</span>
                    <div className="flex flex-col truncate">
                      <div className="flex items-center gap-1">
                         <span className="font-bold truncate">{team.name}</span>
                      </div>
                      <span className="text-[10px] text-muted-foreground uppercase">{team.region}</span>
                    </div>
                  </div>
                 <div className="text-center font-mono font-medium">
                    {item.score} <span className="text-[10px] text-muted-foreground">pts</span>
                 </div>
                 <div className="text-right text-xs text-muted-foreground">
                    {item.record}
                 </div>
               </div>
             );
           })}
        </div>
      </div>

      {/* Info Card (Bottom) - Replacing News */}
      <div className="bg-card rounded-xl border p-5">
        <h3 className="font-bold text-lg mb-2">What are Global Power Rankings?</h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
          GPR is a ranking of team strength in Tier 1 play. It is calculated using a mix of the following scores:
        </p>
        
        <div className="space-y-3 bg-accent/20 rounded-lg p-3">
           <h4 className="font-semibold text-sm mb-2">Team Performance</h4>
           <div className="flex gap-3 items-start">
             <div className="mt-0.5 text-primary">▲</div>
             <div>
                <div className="text-xs font-bold">Context of Play</div>
                <div className="text-[10px] text-muted-foreground">Ex: Worlds Playoffs &gt; Regular Season</div>
              </div>
           </div>
           <div className="flex gap-3 items-start">
             <div className="mt-0.5 text-primary">⚡</div>
             <div>
               <div className="text-xs font-bold">Recent Performance</div>
               <div className="text-[10px] text-muted-foreground">Teams' latest matches matter more</div>
             </div>
           </div>
        </div>

        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold">Regional Strength Score</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1"><img src="/images/LCK-icon.png" alt="LCK" className="w-4 h-4 object-contain" /> LCK: 1738</div>
            <div className="flex items-center gap-1"><img src="/images/LPL-icon.png" alt="LPL" className="w-4 h-4 object-contain" /> LPL: 1508</div>
            <div className="flex items-center gap-1"><img src="/images/LEC-icon.png" alt="LEC" className="w-4 h-4 object-contain" /> LEC: 1339</div>
            <div className="flex items-center gap-1"><img src="/images/LCP-icon.png" alt="LCP" className="w-4 h-4 object-contain" /> LCP: 1338</div>
          </div>
        </div>

        <div className="mt-4 text-center">
            <a href="#" className="text-primary text-sm font-bold hover:underline inline-flex items-center">
                More Info 
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            </a>
        </div>
      </div>

    </div>
  );
}
