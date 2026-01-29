import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { tournaments } from '@/data/mockData';
import { Calendar, MapPin } from 'lucide-react';

export default function Tournaments() {
  return (
    <>
      <Helmet>
        <title>Tournaments - LOL Esports</title>
        <meta name="description" content="Major League of Legends tournaments including Worlds, MSI, and more." />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Major Tournaments</h1>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
          {tournaments.map((tournament, index) => {
            let link = '#';
            if (tournament.id === 'first-stand') link = '/tournaments/first-stand-2025';
            if (tournament.id === 'msi') link = '/tournaments/msi-2025';
            if (tournament.id === 'ewc') link = '/tournaments/ewc-2025';
            if (tournament.id === 'worlds') link = '/tournaments/worlds-2025';
            if (tournament.id === 'one-vs-one') link = '/tournaments/1v1-lol';

            return (
            <Link 
              key={tournament.id} 
              to={link}
              className="block"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group overflow-hidden rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-lg h-full"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={tournament.image} 
                    alt={tournament.name}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h2 className="text-2xl font-bold">{tournament.name}</h2>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-muted-foreground mb-4">{tournament.description}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{tournament.startDate} - {tournament.endDate}</span>
                    </div>
                    {/* Placeholder location since it wasn't in the type initially, but good for UI */}
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{tournament.location || 'Global / Various'}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
        </div>
      </div>
    </>
  );
}
