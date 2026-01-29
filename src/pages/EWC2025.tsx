import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Trophy, MapPin, Calendar, Swords, Shield, Star, Crown, ChevronRight } from 'lucide-react';

export default function EWC2025() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
      <Helmet>
        <title>2025 Esports World Cup - LOL Esports</title>
        <meta name="description" content="Coverage of the 2025 Esports World Cup League of Legends tournament in Riyadh." />
      </Helmet>

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
       <div className="absolute inset-0 bg-[url('/images/ewc-champion-1.webp')] opacity-50 bg-cover" style={{ backgroundPosition: '50% 30%' }} />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          > 
            <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400 leading-tight">
              Grand Finals: GEN Outlasts AL in 5-Game Thriller, Kiin Named FMVP
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm md:text-base">
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Calendar className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-yellow-500 uppercase font-bold">Date</div>
                  <div>July 2025</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <MapPin className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-yellow-500 uppercase font-bold">Location</div>
                  <div className="text-yellow-400">Riyadh, Saudi Arabia</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-yellow-500 uppercase font-bold">Champion</div>
                  <div className="font-bold text-yellow-400">GEN.G (LCK)</div>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              In a historic clash in Riyadh, GEN.G secured the Esports World Cup title after a grueling 3-2 victory over the tournament's Cinderella story, Anyone's Legend (AL).
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* AL's Dark Horse Journey */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Star className="w-6 h-6 text-primary" />
                The Rise of a Dark Horse: AL's Journey
              </h2>
              <div className="prose dark:prose-invert max-w-none text-muted-foreground space-y-4">
                <p>
                  Coming into the tournament as an underdog, <strong>Anyone's Legend (AL)</strong> shocked the world with a miraculous run to the finals.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
                  <div className="bg-card border rounded-lg p-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full -translate-y-1/2 translate-x-1/3" />
                    <h3 className="font-bold text-lg mb-2 text-foreground">Quarterfinals</h3>
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-bold">AL</div>
                      <div className="text-2xl font-black text-red-500">2 - 1</div>
                      <div className="text-muted-foreground">HLE</div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      AL proved their mettle by taking down the LCK powerhouse Hanwha Life Esports in a tense 3-game series.
                    </p>
                  </div>
                  <div className="bg-card border rounded-lg p-4 relative overflow-hidden ring-1 ring-red-500/50">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full -translate-y-1/2 translate-x-1/3" />
                    <h3 className="font-bold text-lg mb-2 text-foreground flex items-center gap-2">
                      Semifinals <span className="text-[10px] bg-red-500 text-white px-2 py-0.5 rounded-full">HISTORIC</span>
                    </h3>
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-bold">AL</div>
                      <div className="text-2xl font-black text-red-500">2 - 0</div>
                      <div className="text-muted-foreground">T1</div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      For the first time in history, an LPL team swept T1 (2-0) on the international stage, shattering a long-standing "demon" and booking their ticket to the finals.
                    </p>
                  </div>
                </div>
                <p>
                  By eliminating two LCK giants back-to-back, AL became the breakout story of 2025, carrying the hopes of the LPL into the Grand Finals.
                </p>
              </div>
            </motion.section>

            {/* Grand Finals Detail */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Swords className="w-6 h-6 text-primary" />
                Grand Finals: The 5-Game Saga
              </h2>
              
              {/* Scoreboard */}
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-yellow-500/30 rounded-lg p-6 text-center mb-8">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mb-6">
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-1">GEN</div>
                    <div className="text-xs text-yellow-500 font-bold">CHAMPION</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-6xl font-black text-yellow-500 tracking-wider">3 : 2</div>
                    <div className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Bo5 Series</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-gray-400 mb-1">AL</div>
                    <div className="text-xs text-gray-500 font-bold">RUNNER-UP</div>
                  </div>
                </div>
                
                <div className="space-y-4 text-left">
                  <div className="bg-black/20 rounded p-4 border border-white/5">
                    <h4 className="font-bold text-white mb-2 text-sm uppercase">Macro View</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      GEN started strong, taking a commanding <strong>2-0 lead</strong> and reaching match point. However, AL refused to go down quietly, displaying incredible resilience to win back-to-back games and level the series at <strong>2-2</strong>. The stage was set for a "Silver Scrapes" decider.
                    </p>
                  </div>
                </div>
              </div>

              {/* Chovy Spotlight */}
              <div className="space-y-6">
                <h3 className="font-bold text-lg mb-4 text-foreground flex items-center gap-2">
                   <Star className="w-4 h-4 text-yellow-500" /> Key Moments: The Chovy Factor
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Game 1 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">Game 1: The Ambush</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Yone vs Cassiopeia</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Chovy locked in <strong>Yone</strong> against Shanks' Cassiopeia. Utilizing a level 1 vision trap in the top river bush, he executed a perfect ambush, forcing Cassiopeia's Flash instantly. This early advantage translated into complete lane dominance, snowballing the game for GEN.
                    </p>
                  </div>

                  {/* Game 5 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">Game 5: Global Presence</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Twisted Fate</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      In the decider, Chovy piloted <strong>Twisted Fate</strong> to perfection. With immaculate wave management and Gold Card spacing, he neutralized the mid lane. His <em>Destiny (R)</em> usage was surgical, repeatedly collapsing on side lanes to break the deadlock and secure the championship.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>
            
            {/* Other Results */}
            <motion.section variants={itemVariants}>
               <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Shield className="w-6 h-6 text-primary" />
                Tournament Outcomes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card border rounded-md p-4 flex items-center justify-between">
                   <div>
                     <div className="text-sm font-bold text-muted-foreground uppercase mb-1">3rd Place Match</div>
                     <div className="font-bold flex items-center gap-2">
                        <img src="/images/t1-logo.svg" className="w-5 h-5" alt="T1"/> T1
                        <span className="text-green-500">2 - 0</span>
                        <img src="/images/g2-logo.webp" className="w-5 h-5" alt="G2"/> G2
                     </div>
                   </div>
                </div>
                 <div className="bg-card border rounded-md p-4 flex items-center justify-between">
                   <div>
                     <div className="text-sm font-bold text-muted-foreground uppercase mb-1">Quarterfinals Upset</div>
                     <div className="font-bold flex items-center gap-2">
                        <img src="/images/g2-logo.webp" className="w-5 h-5" alt="G2"/> G2
                        <span className="text-green-500">2 - 1</span>
                        <img src="/images/blg-logo.png" className="w-5 h-5" alt="BLG"/> BLG
                     </div>
                   </div>
                </div>
              </div>
            </motion.section>

          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            
            {/* FMVP Card */}
            <motion.section variants={itemVariants}>
              <div className="bg-gradient-to-br from-yellow-900/50 to-black border border-yellow-500/50 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                  <Crown className="w-24 h-24 text-yellow-500" />
                </div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500 text-black text-xs font-black uppercase tracking-wider mb-4">
                    <Trophy className="w-3 h-3" /> Finals MVP
                  </div>
                  <h3 className="text-4xl font-black text-white italic mb-1">KIIN</h3>
                  <p className="text-yellow-500 font-medium text-sm mb-4">Top Laner • GEN</p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    The rock of GEN.G. Kiin's stability and clutch playmaking throughout the series earned him the prestigious MVP title.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Teams */}
            <motion.section variants={itemVariants}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" /> Participating Teams
              </h3>
              <div className="space-y-3">
                {[
                  { region: 'LCK', team: 'GEN.G', tag: 'GEN', logo: '/images/geng-1.svg', color: 'border-l-orange-500', desc: 'Champion' },
                  { region: 'LPL', team: 'Anyone\'s Legend', tag: 'AL', logo: '/images/al-logo.png', color: 'border-l-red-500', desc: 'Runner-up' },
                  { region: 'LCK', team: 'T1', tag: 'T1', logo: '/images/t1-logo.svg', color: 'border-l-orange-500', desc: '3rd Place' },
                  { region: 'LEC', team: 'G2 Esports', tag: 'G2', logo: '/images/g2-logo.webp', color: 'border-l-blue-500', desc: '4th Place' },
                  { region: 'LPL', team: 'Bilibili Gaming', tag: 'BLG', logo: '/images/blg-logo.png', color: 'border-l-red-500', desc: 'Top 8' },
                  { region: 'LCK', team: 'Hanwha Life', tag: 'HLE', logo: '/images/hle-logo.png', color: 'border-l-orange-500', desc: 'Top 8' },
                ].map((t) => (
                  <div key={t.tag} className={`bg-card border shadow-sm rounded-r-md p-3 flex items-center justify-between border-l-4 ${t.color}`}>
                    <div>
                      <div className="font-bold text-sm">{t.team}</div>
                      <div className="text-xs text-muted-foreground">{t.region} Region</div>
                    </div>
                    <img src={t.logo} alt={t.tag} className="w-8 h-8 object-contain" />
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Info Card */}
            <motion.section variants={itemVariants}>
              <div className="bg-blue-900/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-bold text-blue-500 text-sm mb-2 flex items-center gap-2">
                  <ChevronRight className="w-4 h-4" /> About EWC
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The Esports World Cup in Riyadh brings together the world's best clubs across multiple game titles, featuring a massive prize pool and cross-game club championship.
                </p>
              </div>
            </motion.section>

          </div>
        </motion.div>
      </div>
    </>
  );
}
