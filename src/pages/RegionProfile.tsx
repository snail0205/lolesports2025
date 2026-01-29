import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { regions, teams } from '@/data/mockData';
import { Users } from 'lucide-react';

export default function RegionProfile() {
  const { id } = useParams();
  const region = regions.find(r => r.id === id);

  if (!region) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold">Region not found</h1>
        <Link to="/regions" className="text-primary hover:underline mt-4 inline-block">
          Back to Regions
        </Link>
      </div>
    );
  }

  // Filter teams for this region
  // mockData has region name in team.region (e.g. 'LCK')
  const regionTeams = teams.filter(t => t.region === region.name);

  return (
    <>
      <Helmet>
        <title>{region.name} - Region Details</title>
        <meta name="description" content={`Details about ${region.name} region and its teams.`} />
      </Helmet>

      <div className="container mx-auto px-4 py-8">
        <Link to="/regions" className="text-muted-foreground hover:text-primary mb-6 inline-block">
          &larr; Back to Regions
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="h-32 w-32 mx-auto mb-6 flex items-center justify-center p-4 bg-card rounded-full shadow-lg border">
             <img 
               src={region.logo} 
               alt={region.name}
               className="max-w-full max-h-full object-contain"
             />
          </div>
          <h1 className="text-4xl font-bold mb-4">{region.name}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{region.description}</p>
        </motion.div>

        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Users className="w-6 h-6" />
          Teams
        </h2>

        {regionTeams.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regionTeams.map((team, index) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                     <div className="h-16 w-16 relative">
                       <img 
                         src={team.logo} 
                         alt={team.name}
                         className="w-full h-full object-contain"
                       />
                     </div>
                     <span className="text-sm font-medium px-3 py-1 rounded-full bg-secondary/50">
                       {team.region}
                     </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{team.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {team.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {team.roster.slice(0, 5).map(player => (
                      <div key={player.id} className="text-xs px-2 py-1 rounded bg-muted">
                        {player.ign}
                      </div>
                    ))}
                    {team.roster.length > 5 && (
                       <div className="text-xs px-2 py-1 rounded bg-muted text-muted-foreground">
                         +{team.roster.length - 5}
                       </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground bg-muted/10 rounded-xl border border-dashed">
            <p>No active teams found for this region.</p>
          </div>
        )}
      </div>
    </>
  );
}
