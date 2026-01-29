import { useParams, Link } from 'react-router-dom';
import { teams } from '@/data/mockData';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Trophy, Swords } from 'lucide-react';

export default function PlayerProfile() {
  const { id } = useParams<{ id: string }>();

  // Find player across all teams
  let player = null;
  let team = null;

  for (const t of teams) {
    const found = t.roster.find((p) => p.id === id);
    if (found) {
      player = found;
      team = t;
      break;
    }
  }

  if (!player || !team) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">Player Not Found</h1>
        <Link to="/players">
          <Button>Back to Players</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/players" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Players
      </Link>

      <div className="grid md:grid-cols-[1fr_2fr] gap-8">
        {/* Left Column: Image & Basic Info */}
        <div className="space-y-6">
          <div className="aspect-[3/4] rounded-xl overflow-hidden bg-muted relative shadow-xl border border-border/50">
             {player.image ? (
               <img src={player.image} alt={player.ign} className="w-full h-full object-cover" />
             ) : (
               <div className="flex items-center justify-center w-full h-full text-muted-foreground text-4xl font-bold">
                 {player.ign[0]}
               </div>
             )}
             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
               <h1 className="text-4xl font-extrabold text-white tracking-tight">{player.ign}</h1>
               <p className="text-gray-300 font-medium">{player.name}</p>
             </div>
          </div>
          
          <div className="bg-card border rounded-xl p-6 space-y-4">
             <div className="flex items-center justify-between">
               <span className="text-muted-foreground">Team</span>
               <div className="flex items-center gap-2 font-bold">
                 <img src={team.logo} alt={team.name} className="w-6 h-6 object-contain" />
                 {team.name}
               </div>
             </div>
             <div className="flex items-center justify-between">
               <span className="text-muted-foreground">Role</span>
               <Badge variant="outline" className="text-base px-3 py-1">{player.role}</Badge>
             </div>
             <div className="flex items-center justify-between">
               <span className="text-muted-foreground">Region</span>
               <span className="font-bold">{team.region}</span>
             </div>
          </div>
        </div>

        {/* Right Column: Bio & Stats */}
        <div className="space-y-8">
          
          {/* Bio Section */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold border-b pb-2">Biography</h2>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {player.bio || `${player.ign} is a professional League of Legends player currently playing as the ${player.role} for ${team.name}. Known for their exceptional mechanics and game knowledge, they are a key player in the ${team.region} region.`}
            </p>
          </div>

          {/* Signature Champions */}
          <div className="space-y-4">
             <h3 className="text-2xl font-bold flex items-center gap-2">
               <Swords className="w-6 h-6 text-primary" />
               Signature Champions
             </h3>
             <div className="flex flex-wrap gap-3">
               {player.signatureChampions ? (
                 player.signatureChampions.map((champ) => (
                   <Badge key={champ} variant="secondary" className="text-lg py-2 px-4 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default">
                     {champ}
                   </Badge>
                 ))
               ) : (
                 <p className="text-muted-foreground">No signature champions listed.</p>
               )}
             </div>
          </div>

          {/* Annual Summary */}
          {player.annualSummary && (
            <div className="space-y-4">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                2025 Annual Summary
              </h3>
              <div className="prose prose-invert max-w-none text-muted-foreground whitespace-pre-line leading-relaxed bg-muted/20 p-6 rounded-xl border border-border/50">
                {player.annualSummary}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
