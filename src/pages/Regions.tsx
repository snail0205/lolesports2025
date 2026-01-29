import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { regions } from '@/data/mockData';

export default function Regions() {
  return (
    <>
      <Helmet>
        <title>Regions - LOL Esports</title>
        <meta name="description" content="League of Legends competitive regions: LCK, LPL, LEC, LMS." />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Competitive Regions</h1>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((region, index) => (
            <Link key={region.id} to={`/regions/${region.id}`} className="block h-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-6 rounded-lg border bg-card text-card-foreground shadow-sm hover:border-primary/50 transition-colors h-full"
              >
                <div className="h-24 w-24 mb-4 flex items-center justify-center p-2">
                  <img 
                    src={region.logo} 
                    alt={region.name}
                    className="max-w-full max-h-full object-contain filter brightness-0 invert dark:invert-0" // Simple trick for black logos on dark mode if needed, but usually logos are colored
                    style={{ filter: 'none' }} // Reset filter for colored logos
                  />
                </div>
                <h2 className="text-2xl font-bold mb-2">{region.name}</h2>
                <p className="text-sm text-muted-foreground">{region.description}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
