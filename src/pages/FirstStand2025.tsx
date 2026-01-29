import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Trophy, MapPin, Calendar, Swords, Shield, Coins, Medal, ChevronRight, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FirstStand2025() {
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
        <title>2025 Global First Stand - LOL Esports</title>
        <meta name="description" content="Official page for the 2025 League of Legends Global First Stand tournament." />
      </Helmet>

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-zinc-900 via-slate-900 to-zinc-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/first-stand-Champion-1.jpg')] opacity-20 bg-cover bg-top" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400">
              2025 GLOBAL FIRST STAND
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm md:text-base">
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Calendar className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Date</div>
                  <div>March 10 - 16, 2025</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <MapPin className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Location</div>
                  <div>LoL Park, Seoul, KR</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Champion</div>
                  <div className="font-bold text-white">Hanwha Life Esports</div>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
              The first-ever international tournament featuring the revolutionary <span className="text-white font-bold">Fearless Draft</span>. 
              Five regional champions clash in Seoul to define the season's meta and claim the first international trophy of 2025.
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
            
            {/* Background Section */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Star className="w-6 h-6 text-primary" />
                Tournament Background
              </h2>
              <div className="prose dark:prose-invert max-w-none text-muted-foreground">
                <p>
                  The <strong>Global First Stand</strong> marks the official start of the international competitive calendar. 
                  Designed to break the monotony of standard drafts, this tournament introduces the "Fearless Draft" system to the global stage for the first time.
                  It serves not only as a battleground for the top teams from LPL, LCK, LEC, LTA, and LCP but also as a showcase for innovation, 
                  forcing teams to dig deep into their champion pools and adapt on the fly.
                </p>
              </div>
            </motion.section>

            {/* Fearless Draft Format */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Swords className="w-6 h-6 text-primary" />
                Fearless Draft Explained
              </h2>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What is "Fearless Draft"?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    In Fearless Draft, once a champion is picked by <strong>any</strong> team in a series, it cannot be picked again for the remainder of that series. 
                    This results in a rapidly shrinking champion pool and escalating strategic complexity.
                  </p>
                  
                  <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
                    <h4 className="font-semibold mb-3 text-center text-sm uppercase tracking-wider">Total Bans Accumulation (BO5)</h4>
                    <div className="grid grid-cols-5 gap-2 text-center">
                      {[1, 2, 3, 4, 5].map((game) => (
                        <div key={game} className="flex flex-col gap-1">
                          <div className="bg-background border rounded py-2 text-sm font-bold">Game {game}</div>
                          <div className="text-xs text-muted-foreground">Standard Bans</div>
                          <div className="font-mono font-bold text-primary">10</div>
                          <div className="text-xs text-muted-foreground mt-1">Fearless Bans</div>
                          <div className="font-mono font-bold text-destructive">{(game - 1) * 10}</div>
                          <div className="text-[10px] text-muted-foreground border-t pt-1 mt-1">Total Unavailable</div>
                          <div className="font-black text-lg">{10 + (game - 1) * 10}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.section>

            {/* Key Moments */}
            <motion.section variants={itemVariants}>
                <h3 className="font-bold text-lg mb-4 text-foreground flex items-center gap-2">
                   <Star className="w-4 h-4 text-yellow-500" /> Key Moments: Shockwaves
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Game 1 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">TES 0-2 KC</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Opener Upset</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      LPL Champion's "Black Opener". As the region's top seed, losing to a European team in the opener was a huge upset, starting a difficult year for TES and LPL.
                    </p>
                  </div>


                  {/* Game 2 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">TES 0-2 CFO</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Super Upset</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The first super upset of the year. Losing to two major wildcard regions in a row, this battle made LPL's #1 seed's international competitiveness questioned like never before.
                    </p>
                  </div>
                </div>
            </motion.section>

            {/* Schedule & Results */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-primary" />
                Tournament Progression
              </h2>
              
              <div className="relative border-l-2 border-muted ml-3 space-y-8 pb-4">
                {/* Round Robin */}
                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-muted border-2 border-background" />
                  <h3 className="font-bold text-lg mb-2">Round Robin Stage</h3>
                  <p className="text-sm text-muted-foreground mb-4">March 10 - 14</p>
                  <div className="bg-card border rounded-md p-4">
                    <p className="text-sm mb-2">Single Round Robin (BO3). Top 4 advance to Knockout Stage.</p>
                    <div className="text-sm font-medium grid grid-cols-2 gap-x-4 gap-y-2">
                      <div className="flex justify-between border-b pb-1"><span>1. HLE</span> <span>4-0</span></div>
                      <div className="flex justify-between border-b pb-1"><span>2. CFO</span> <span>3-1</span></div>
                      <div className="flex justify-between border-b pb-1"><span>3. KC</span> <span>1-3</span></div>
                      <div className="flex justify-between border-b pb-1"><span>4. TES</span> <span>1-3</span></div>
                      <div className="flex justify-between text-muted-foreground"><span>5. TL</span> <span>1-3</span></div>
                    </div>
                  </div>
                </div>

                {/* Semifinals */}
                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />
                  <h3 className="font-bold text-lg mb-2">Semifinals</h3>
                  <p className="text-sm text-muted-foreground mb-4">March 15</p>
                  <div className="space-y-2">
                    <div className="bg-card border rounded-md p-3 flex items-center justify-between">
                      <div className="flex items-center gap-2"><span className="font-bold">HLE</span> <span className="text-xs text-muted-foreground">(LCK)</span></div>
                      <div className="font-mono font-bold text-xl">3 - 0</div>
                      <div className="flex items-center gap-2 text-right"><span className="text-xs text-muted-foreground">(LPL)</span> <span className="font-bold text-muted-foreground">TES</span></div>
                    </div>
                    <div className="bg-card border rounded-md p-3 flex items-center justify-between">
                      <div className="flex items-center gap-2"><span className="font-bold">KC</span> <span className="text-xs text-muted-foreground">(LEC)</span></div>
                      <div className="font-mono font-bold text-xl">3 - 2</div>
                      <div className="flex items-center gap-2 text-right"><span className="text-xs text-muted-foreground">(LCP)</span> <span className="font-bold text-muted-foreground">CFO</span></div>
                    </div>
                  </div>
                </div>

                {/* Finals */}
                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-yellow-500 border-2 border-background shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                  <h3 className="font-bold text-lg mb-2 text-yellow-500">Grand Finals</h3>
                  <p className="text-sm text-muted-foreground mb-4">March 16</p>
                  <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-yellow-500/30 rounded-lg p-6 text-center">
                    <div className="flex items-center justify-center gap-8 mb-4">
                      <div className="text-2xl font-black text-white">HLE</div>
                      <div className="text-4xl font-black text-yellow-500">3 : 1</div>
                      <div className="text-2xl font-black text-gray-400">KC</div>
                    </div>
                    <div className="inline-block bg-yellow-500/20 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full border border-yellow-500/50">
                      CHAMPION: Hanwha Life Esports
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            
            {/* Participating Teams */}
            <motion.section variants={itemVariants}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" /> Teams
              </h3>
              <div className="space-y-3">
                {[
                  { region: 'LPL', team: 'Top Esports', tag: 'TES', logo: '/images/tes-logo.png', color: 'border-l-red-500' },
                  { region: 'LCK', team: 'Hanwha Life', tag: 'HLE', logo: '/images/hle-logo.png', color: 'border-l-orange-500' },
                  { region: 'LEC', team: 'Karmine Corp', tag: 'KC', logo: '/images/kc-logo.png', color: 'border-l-blue-500' },
                  { region: 'LTA', team: 'Team Liquid', tag: 'TL', logo: '/images/Team-Liquid-logo.png', color: 'border-l-indigo-500' },
                  { region: 'LCP', team: 'CTBC Flying Oyster', tag: 'CFO', logo: '/images/cfo-logo.png', color: 'border-l-green-500' },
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

            {/* Prize Pool */}
            <motion.section variants={itemVariants}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Coins className="w-5 h-5" /> Prize Pool
              </h3>
              <Card>
                <CardContent className="p-0">
                  <div className="bg-primary/10 p-4 text-center border-b">
                    <div className="text-xs text-muted-foreground uppercase font-bold">Total Pool</div>
                    <div className="text-2xl font-black text-primary">$1,000,000</div>
                  </div>
                  <div className="divide-y text-sm">
                    <div className="flex justify-between p-3 bg-yellow-500/5">
                      <span className="flex items-center gap-2 font-medium">
                        <Medal className="w-4 h-4 text-yellow-500" /> 
                        <div>
                          <div>1st Place</div>
                          <div className="text-[10px] text-yellow-600 font-bold">Direct Qualification to MSI 2025</div>
                        </div>
                      </span>
                      <span className="font-mono">$400,000</span>
                    </div>
                    <div className="flex justify-between p-3">
                      <span className="flex items-center gap-2 text-muted-foreground"><Medal className="w-4 h-4 text-gray-400" /> 2nd Place</span>
                      <span className="font-mono">$200,000</span>
                    </div>
                    <div className="flex justify-between p-3">
                      <span className="flex items-center gap-2 text-muted-foreground"><Medal className="w-4 h-4 text-orange-700" /> 3rd-4th</span>
                      <span className="font-mono">$100,000</span>
                    </div>
                    <div className="flex justify-between p-3 text-muted-foreground">
                      <span className="pl-6">5th Place</span>
                      <span className="font-mono">$50,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.section>

            {/* MVP Card */}
            <motion.section variants={itemVariants}>
              <Card className="overflow-hidden border-yellow-500/30">
                <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 p-6 text-center text-white relative">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Star className="w-24 h-24" />
                  </div>
                  <div className="relative z-10">
                    <div className="text-yellow-500 font-black tracking-widest text-sm mb-2">FINALS MVP</div>
                    <div className="text-3xl font-black mb-1">ZEKA</div>
                    <div className="text-gray-400 text-sm">Mid Laner • HLE</div>
                  </div>
                </div>
              </Card>
            </motion.section>
            
            {/* 2026 Preview */}
             <motion.section variants={itemVariants}>
              <div className="bg-blue-900/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="font-bold text-blue-500 text-sm mb-2 flex items-center gap-2">
                  <ChevronRight className="w-4 h-4" /> Looking Ahead: 2026
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The stakes are rising. Starting from the 2026 First Stand, the tournament champion will not only claim the trophy but also secure a 
                  <span className="text-blue-400 font-bold"> direct qualification spot for MSI 2026</span>, adding a massive strategic incentive to the season opener.
                </p>
              </div>
            </motion.section>

          </div>
        </motion.div>
      </div>
    </>
  );
}
