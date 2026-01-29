import { teams } from "@/data/mockData";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Trophy } from "lucide-react";

export function PlayerSpotlight() {
  // Find Faker directly for the spotlight
  const team = teams.find(t => t.id === 't1');
  const player = team?.roster.find(p => p.id === 'faker');

  if (!player) return null;

  return (
    <div className="mt-8 bg-gradient-to-r from-zinc-900 to-zinc-950 rounded-xl border border-zinc-800 p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      
      {/* GOAT Emoji */}
      <div className="absolute top-4 right-4 text-4xl z-20 hover:scale-110 transition-transform cursor-default">
        🐐
      </div>
      
      <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-3 h-3" />
            Player of the Year
          </div>
          
          <div>
            <h3 className="text-3xl font-black italic tracking-tighter text-white">
              {player.ign.toUpperCase()}
            </h3>
            <p className="text-lg text-muted-foreground font-medium">
              {player.name}
            </p>
          </div>

          <p className="text-sm text-gray-400 max-w-md">
            {player.bio || "Legendary Mid Laner for T1. 6x World Champion and the face of League of Legends esports."}
          </p>

          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {player.signatureChampions?.slice(0, 3).map((champ) => (
              <span key={champ} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-300 border border-zinc-700">
                {champ}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <Link to="/players">
              <Button variant="outline" className="gap-2 group">
                View Player Profile
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="shrink-0 relative">
          {player.image ? (
            <div className="relative w-48 h-48 md:w-56 md:h-56">
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-10" />
              <img 
                src={player.image} 
                alt={player.ign} 
                className="w-full h-full object-cover object-top rounded-lg md:rounded-none mask-image-b"
                style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
              />
            </div>
          ) : (
            <div className="w-48 h-48 bg-zinc-800 rounded-full" />
          )}
        </div>
      </div>
    </div>
  );
}
