import { tournaments } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Globe, Trophy } from 'lucide-react';

export function ScheduleSidebar({ className }: { className?: string }) {
  // Helper to format dates like "Mar 10 - Mar 16"
  const formatDateRange = (start: string, end: string) => {
    const s = new Date(start);
    const e = new Date(end);
    const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return `${s.toLocaleDateString('en-US', opts)} - ${e.toLocaleDateString('en-US', opts)}`;
  };

  // Mocking "Regional Split" since it's not explicitly in tournaments but implied
  const scheduleItems = [
    {
      label: 'ALL REGIONS',
      title: 'Regional Split',
      date: 'Jan 12 - Feb 24',
      type: 'regional',
    },
    ...tournaments.map(t => ({
      label: 'INTERNATIONAL',
      title: t.name,
      date: formatDateRange(t.startDate, t.endDate),
      type: 'international',
    }))
  ];

  return (
    <div className={cn("flex flex-col w-full lg:w-64 shrink-0", className)}>
      <div className="font-bold text-xl mb-6 px-4 hidden lg:block">Schedule</div>
      <div className="space-y-1">
        {scheduleItems.map((item, idx) => (
          <div 
            key={idx} 
            className={cn(
              "group flex flex-col px-4 py-3 cursor-pointer hover:bg-accent/50 transition-colors border-l-2",
              idx === 0 ? "border-primary bg-accent/10" : "border-transparent"
            )}
          >
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5 flex items-center gap-1">
              {item.type === 'international' ? <Globe className="w-3 h-3" /> : <Trophy className="w-3 h-3" />}
              {item.label}
            </span>
            <span className={cn("font-bold text-sm", idx === 0 ? "text-primary" : "text-foreground group-hover:text-primary")}>
              {item.title}
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              {item.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
