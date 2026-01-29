import { Link } from 'react-router-dom';
import { teams } from '@/data/mockData';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { Search } from 'lucide-react';

export default function Players() {
  const [searchTerm, setSearchTerm] = useState('');

  // Flatten all players
  const allPlayers = teams.flatMap(team => 
    team.roster.filter(player => !player.isHidden).map(player => ({ ...player, team }))
  );

  const filteredPlayers = allPlayers.filter(p => 
    p.ign.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.team.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Pro Players</h1>
          <p className="text-muted-foreground">Meet the legends of the rift.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search players..." 
            className="pl-9"
            value={searchTerm}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredPlayers.map((player) => (
          <Link key={player.id} to={`/players/${player.id}`} className="group">
            <Card className="overflow-hidden border-0 bg-muted/30 hover:bg-muted transition-all duration-300 h-full">
              <CardContent className="p-0 relative aspect-[4/5]">
                {player.image ? (
                   <img 
                     src={player.image} 
                     alt={player.ign} 
                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                   />
                ) : (
                   <div className="w-full h-full flex items-center justify-center bg-secondary text-4xl font-bold text-muted-foreground">
                     {player.ign[0]}
                   </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 w-full p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <img src={player.team.logo} alt={player.team.name} className="w-4 h-4 object-contain" />
                    <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">{player.team.id}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white leading-none mb-1 group-hover:text-primary transition-colors">{player.ign}</h3>
                  <p className="text-xs text-gray-400 font-medium">{player.role}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      {filteredPlayers.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No players found matching "{searchTerm}"
        </div>
      )}
    </div>
  );
}
