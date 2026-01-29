import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { teams } from '@/data/mockData';
import { User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Teams() {
  return (
    <>
      <Helmet>
        <title>Teams - LOL Esports</title>
        <meta name="description" content="Top League of Legends teams: T1, Gen.G, BLG, HLE." />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Pro Teams</h1>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {teams.filter(team => !team.isHidden).map((team, index) => (
            <motion.div
              key={team.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-lg border bg-card text-card-foreground shadow-sm relative"
            >
              {team.trophyImage && (
                 <div className="absolute -top-5 -right-5 z-10" title="Champion">
                    <img 
                      src={team.trophyImage} 
                      alt="Trophy" 
                      className="w-16 h-16 object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)] hover:scale-110 transition-transform duration-300" 
                    />
                 </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-16 w-16 bg-black rounded-full flex items-center justify-center p-2 border border-border">
                    <img 
                      src={team.logo} 
                      alt={team.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{team.name}</h2>
                    <Badge variant="secondary" className="mt-1">
                      {team.region}
                    </Badge>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6">{team.description}</p>
                
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <User className="h-4 w-4" /> Active Roster
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {team.roster.map((player) => (
                    <div key={player.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                      <div className="font-medium">{player.ign}</div>
                      <div className="text-xs text-muted-foreground">{player.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
