import { motion } from 'framer-motion';
import { Trophy, MapPin, Calendar, Swords, Shield, Star, Crown, Globe } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { SEO } from '@/components/SEO';

export default function MSI2025() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "Mid-Season Invitational 2025",
    "startDate": "2025-06-28",
    "endDate": "2025-07-13",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Pacific Coliseum",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Vancouver",
        "addressCountry": "CA"
      }
    },
    "image": ["https://lolesports-competition.com/images/msi-champion-1.jpg"],
    "description": "The 2025 Mid-Season Invitational (MSI) in Vancouver. Top LoL Esports teams compete for the MSI trophy.",
    "organizer": {
      "@type": "Organization",
      "name": "Riot Games",
      "url": "https://lolesports.com"
    },
    "performer": [
      { "@type": "SportsTeam", "name": "GEN.G" },
      { "@type": "SportsTeam", "name": "T1" },
      { "@type": "SportsTeam", "name": "Bilibili Gaming" },
      { "@type": "SportsTeam", "name": "G2 Esports" }
    ]
  };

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
      <SEO 
        title="MSI LoL 2025 | Mid-Season Invitational Schedule, Standings & Results"
        description="Follow MSI LoL 2025 in Vancouver. Get the latest scores, schedule, and brackets as GEN, T1, and top teams fight for the Mid-Season Invitational title."
        canonical="/tournaments/msi-2025"
        schema={schema}
      />

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-zinc-900 via-slate-900 to-zinc-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/msi-champion-1.jpg')] opacity-30 bg-cover bg-center" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400">
              2025 MID-SEASON INVITATIONAL
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm md:text-base">
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Calendar className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Date</div>
                  <div>June 28 - July 13, 2025</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <MapPin className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Location</div>
                  <div>Pacific Coliseum, Vancouver</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Trophy className="w-5 h-5 text-yellow-400" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Champion</div>
                  <div className="font-bold text-white">GEN.G</div>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-300 max-w-2xl leading-relaxed">
              The stage is set in Vancouver for the Mid-Season Invitational! 
              The world's top ten teams collide in an epic showdown for regional pride and the coveted MSI trophy. 
              Get ready for the clash of legends.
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
            
            {/* Highlights */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Star className="w-6 h-6 text-primary" />
                Tournament Highlights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <Trophy className="w-8 h-8 text-yellow-500 mt-1" />
                      <div>
                        <h3 className="font-bold text-lg">LCK Dominance</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          An all-LCK Grand Final featuring GEN vs T1, showcasing the region's overwhelming strength.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <Globe className="w-8 h-8 text-blue-500 mt-1" />
                      <div>
                        <h3 className="font-bold text-lg">Global Reach</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Peak viewership exceeded 3.42 million, setting a new mid-season record.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.section>

            {/* Format Explained */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Swords className="w-6 h-6 text-primary" />
                Format Overview
              </h2>
              <div className="space-y-6">
                 <div className="relative border-l-2 border-muted ml-3 space-y-8 pb-4">
                  <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-muted border-2 border-background" />
                    <h3 className="font-bold text-lg mb-2">Play-In Stage</h3>
                    <p className="text-sm text-muted-foreground mb-2">June 28 - 30</p>
                    <div className="bg-card border rounded-md p-4 space-y-3">
                      <p className="text-sm">
                        Eight teams compete in a <span className="text-foreground font-bold">Double Elimination Bracket</span>. 
                        The field is divided into two groups of four. The top team from each group advances to the Bracket Stage.
                      </p>
                      <div className="flex items-center gap-4 text-sm bg-muted/30 p-2 rounded">
                         <div className="flex items-center gap-2 font-bold"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Qualified:</div>
                         <div className="flex gap-4">
                           <span className="flex items-center gap-1"><img src="/images/blg-logo.png" className="w-4 h-4"/> BLG</span>
                           <span className="flex items-center gap-1"><img src="/images/g2-logo.webp" className="w-4 h-4"/> G2</span>
                         </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative pl-8 border-l-2 border-muted pb-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />
                  <h3 className="font-bold text-lg mb-2">Bracket Stage: Opening Round</h3>
                  <p className="text-sm text-muted-foreground mb-2">July 2 - 5</p>
                  <p className="text-sm text-muted-foreground">
                    The top 8 teams clashed in the first round of the Double Elimination Bracket. GEN and T1 asserted dominance early, while BLG and AL showcased their strength in high-pressure matchups.
                  </p>
                </div>

                <div className="relative pl-8 pb-8 border-l-2 border-muted">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />
                  <h3 className="font-bold text-lg mb-2">Bracket Stage: Semifinals</h3>
                  <p className="text-sm text-muted-foreground mb-2">July 6 - 7</p>
                  <p className="text-sm text-muted-foreground">
                    The competition intensified as the field narrowed to the final four. BLG and AL put up fierce fights, but the LCK giants proved too strong, advancing further into the bracket.
                  </p>
                </div>

                <div className="relative pl-8 pb-8 border-l-2 border-muted">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />
                  <h3 className="font-bold text-lg mb-2">Winners' Bracket Final</h3>
                  <p className="text-sm text-muted-foreground mb-2">July 9</p>
                  <p className="text-sm text-muted-foreground">
                    In the clash of LCK titans, GEN defeated T1 to secure the first Grand Finals spot, sending T1 to the Losers' Bracket to fight for survival.
                  </p>
                </div>

                <div className="relative pl-8 pb-8 border-l-2 border-muted">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />
                  <h3 className="font-bold text-lg mb-2">Losers' Bracket Final</h3>
                  <p className="text-sm text-muted-foreground mb-2">July 12</p>
                  <p className="text-sm text-muted-foreground">
                    T1 faced the rising LPL force AL in a do-or-die match. After a grueling 5-game series, T1 eliminated AL (3-2) to set up a rematch against GEN in the Grand Finals.
                  </p>
                </div>

                <div className="relative pl-8">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-yellow-500 border-2 border-background" />
                  <h3 className="font-bold text-lg mb-2 text-yellow-500">Grand Finals</h3>
                  <p className="text-sm text-muted-foreground mb-2">July 13</p>
                  <p className="text-sm text-muted-foreground">
                    The LCK Civil War concluded the tournament as GEN and T1 met once again. GEN emerged victorious in a 5-game thriller, completing their revenge.
                  </p>
                </div>
              </div>
            </div>
              
              <div className="mt-8">
                <h3 className="font-bold text-lg mb-4">Tournament Bracket</h3>
                <div className="w-full bg-black/20 rounded-lg overflow-hidden border border-white/10 flex items-center justify-center p-2">
                   <img src="/images/msi-2025-bracket.jpg" alt="MSI 2025 Bracket Visualization" className="w-full h-auto object-contain rounded" />
                </div>
              </div>
            </motion.section>

            {/* Key Moments */}
            <motion.section variants={itemVariants}>
                <h3 className="font-bold text-lg mb-4 text-foreground flex items-center gap-2">
                   <Star className="w-4 h-4 text-yellow-500" /> Key Moments: Epic Clashes
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Game 1 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">T1 3-2 AL</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Losers' Final</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Classic 5-game tug-of-war. AL forced T1 to the edge with a "W-L-W-L-L" pattern. In the decider, Gumayusi's Jinx went 15/0 Godlike, crushing AL and showing the depth of a top-tier powerhouse.
                    </p>
                  </div>


                  {/* Game 2 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">GEN 3-2 T1</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Grand Finals</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      MSI's peak showdown. New King GEN and Legend T1 went 5 games in the final. Chovy won FMVP, a key footnote for his annual performance.
                    </p>
                  </div>
                </div>
            </motion.section>

            {/* Grand Finals Detail */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Crown className="w-6 h-6 text-yellow-500" />
                Grand Finals: The LCK Civil War
              </h2>
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-yellow-500/30 rounded-lg p-6 text-center mb-8">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-black text-white mb-1">GEN</div>
                    <div className="text-xs text-yellow-500 font-bold">CHAMPION</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-5xl font-black text-yellow-500 tracking-wider">3 : 2</div>
                    <div className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Bo5 Series</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black text-gray-400 mb-1">T1</div>
                    <div className="text-xs text-gray-500 font-bold">RUNNER-UP</div>
                  </div>
                </div>
                <div className="text-left bg-black/20 rounded p-4 border border-white/5">
                  <h4 className="font-bold text-white mb-2 text-sm uppercase">Game 5 Decider</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    A dramatic conclusion to an epic series. Although T1 secured "First Blood" to start the deciding game, 
                    GEN demonstrated their signature resilience. Through superior mid-to-late game macro and decisive teamfighting, 
                    they reversed the momentum to close out the series and lift the trophy.
                  </p>
                </div>
              </div>

              {/* FMVP Spotlight */}
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 rounded-xl border border-yellow-500/20 p-6 relative overflow-hidden group">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                
                <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                  <div className="shrink-0 relative">
                     <div className="relative w-40 h-40 md:w-48 md:h-48 overflow-hidden rounded-full border-4 border-yellow-500/30 shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                       <img 
                         src="/images/chovy-fmvp-1.jpg" 
                         alt="Chovy" 
                         className="w-full h-full object-cover"
                       />
                     </div>
                     <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                       FMVP
                     </div>
                  </div>

                  <div className="flex-1 text-center md:text-left space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-500 text-xs font-bold uppercase tracking-wider border border-yellow-500/20">
                      <Trophy className="w-3 h-3" />
                      Finals MVP
                    </div>
                    
                    <div>
                      <h3 className="text-4xl font-black italic tracking-tighter text-white mb-1">
                        CHOVY
                      </h3>
                      <p className="text-lg text-muted-foreground font-medium flex items-center justify-center md:justify-start gap-2">
                        Jeong Ji-hoon <span className="w-1 h-1 rounded-full bg-zinc-600"/> Mid Laner
                      </p>
                    </div>

                    <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
                      The absolute anchor of GEN.G. Chovy's performance in the finals was nothing short of legendary. 
                      His ability to absorb pressure and deliver massive damage in teamfights on <span className="text-white font-bold">Yone</span> and <span className="text-white font-bold">Corki</span> was the difference-maker in the 5-game thriller.
                    </p>

                    <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
                      {['Yone', 'Corki', 'Azir'].map((champ) => (
                        <span key={champ} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-300 border border-zinc-700">
                          {champ}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

          </div>

          {/* Sidebar Column */}
          <div className="space-y-8">
            
            {/* Key Teams */}
            <motion.section variants={itemVariants}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" /> Key Teams
              </h3>
              <div className="space-y-3">
                {[
                  { region: 'LCK', team: 'GEN.G', tag: 'GEN', logo: '/images/geng-1.svg', color: 'border-l-orange-500', desc: 'Champion. Known for robotic precision.' },
                  { region: 'LCK', team: 'T1', tag: 'T1', logo: '/images/t1-logo.svg', color: 'border-l-orange-500', desc: 'Runner-up. Legendary resilience.' },
                  { region: 'LPL', team: 'Bilibili Gaming', tag: 'BLG', logo: '/images/blg-logo.png', color: 'border-l-red-500', desc: 'Dominant in Play-ins (3-0 vs GAM, G2).' },
                  { region: 'LPL', team: 'Anyone\'s Legend', tag: 'AL', logo: '/images/al-logo.png', color: 'border-l-red-500', desc: 'Rising power from LPL.' },
                  { region: 'LEC', team: 'G2 Esports', tag: 'G2', logo: '/images/g2-logo.webp', color: 'border-l-blue-500', desc: 'LEC Powerhouse. Unique playstyle.' },
                ].map((t) => (
                  <div key={t.tag} className={`bg-card border shadow-sm rounded-r-md p-3 border-l-4 ${t.color}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="font-bold text-sm">{t.team}</div>
                        <div className="text-xs text-muted-foreground">{t.region} Region</div>
                      </div>
                      <img src={t.logo} alt={t.tag} className="w-8 h-8 object-contain" />
                    </div>
                    <p className="text-xs text-muted-foreground leading-snug">
                      {t.desc}
                    </p>
                  </div>
                ))}
              </div>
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
                    <div className="text-3xl font-black mb-1">CHOVY</div>
                    <div className="text-gray-400 text-sm">Mid Laner • GEN</div>
                  </div>
                </div>
              </Card>
            </motion.section>

            {/* Key Update */}
            <motion.section variants={itemVariants}>
              <div className="bg-yellow-900/10 border border-yellow-500/20 rounded-lg p-4">
                <h4 className="font-bold text-yellow-500 text-sm mb-2 flex items-center gap-2">
                  <Star className="w-4 h-4" /> Key Update
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The MSI Champion directly qualifies for <span className="text-yellow-400 font-bold">Worlds 2025</span> (pending Summer Playoffs qualification) and secures an <span className="text-yellow-400 font-bold">additional slot</span> for their region.
                </p>
              </div>
            </motion.section>
            
          </div>
        </motion.div>
      </div>
    </>
  );
}
