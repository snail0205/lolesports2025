import { motion } from 'framer-motion';
import { Trophy, MapPin, Calendar, Swords, Shield, Star, Crown, AlertTriangle, ChevronRight } from 'lucide-react';
import { SEO } from '@/components/SEO';

export default function Worlds2025() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "League of Legends World Championship 2025",
    "startDate": "2025-10-14",
    "endDate": "2025-11-09",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Chengdu Financial City Performing Arts Center",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Chengdu",
        "addressCountry": "CN"
      }
    },
    "image": ["https://lolesports-competition.com/images/t1-champion.jpg"],
    "description": "Worlds LoL 2025 Coverage. T1 wins 6th title in China. Full results, standings, and highlights from the 2025 World Championship.",
    "organizer": {
      "@type": "Organization",
      "name": "Riot Games",
      "url": "https://lolesports.com"
    },
    "performer": [
      { "@type": "SportsTeam", "name": "T1" },
      { "@type": "SportsTeam", "name": "KT Rolster" },
      { "@type": "SportsTeam", "name": "Gen.G" },
      { "@type": "SportsTeam", "name": "Top Esports" }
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
        title="Worlds LoL 2025 | T1's 6th Title & Results Coverage"
        description="Complete coverage of Worlds LoL 2025. T1 defeats KT to win their 6th World Championship. See standings, highlights, and Gumayusi's FMVP performance."
        canonical="/tournaments/worlds-2025"
        schema={schema}
      />

      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-zinc-950 via-red-950 to-zinc-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/t1-champion.jpg')] opacity-50 bg-cover bg-top" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-block bg-red-600/20 text-red-500 text-xs font-bold px-3 py-1 rounded-full border border-red-600/50 mb-4 uppercase tracking-wider">
              Earn Your legacy
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-400 leading-tight">
              T1's 6th Crown & The Fall of LPL: A Tale of Two Regions
            </h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-sm md:text-base">
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Calendar className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Date</div>
                  <div>Oct 14 - Nov 9, 2025</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <MapPin className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Host</div>
                  <div>China (Beijing, Shanghai, Chengdu)</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Trophy className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-bold">Champion</div>
                  <div className="font-bold text-white">T1 (6th Title)</div>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-300 max-w-3xl leading-relaxed">
              In a tournament defined by LCK dominance and LPL heartbreak, T1 secured their third consecutive World Championship title, cementing the greatest dynasty in esports history.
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
            
            {/* The Prologue: LPL's Nightmare */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-500" />
                Prologue: The Collapse of LPL
              </h2>
              <div className="prose dark:prose-invert max-w-none text-muted-foreground space-y-4">
                <p>
                  The signs of disaster appeared early. In the Play-In Stage, LPL's 4th seed <strong>Invictus Gaming (iG)</strong> fell 1-3 to T1 (LCK #4), resulting in a humiliating early exit. iG finished 17th out of 17 teams, marking the first time an LPL team placed dead last at Worlds.
                </p>
                <div className="bg-red-950/20 border border-red-900/50 rounded-lg p-4 my-4">
                   <h3 className="font-bold text-red-400 mb-2 flex items-center gap-2">
                     <Shield className="w-4 h-4" /> Swiss Stage Shock
                   </h3>
                   <p className="text-sm">
                     The nightmare continued in the Swiss Stage. <strong>Bilibili Gaming (BLG)</strong>, the LPL 1st seed and tournament favorite, imploded with a 2-3 record. Their premature elimination at 16th place stands as one of the worst performances by a major region's top seed in history.
                   </p>
                </div>
              </div>
            </motion.section>

            {/* Knockout Stage: Ice & Fire */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Swords className="w-6 h-6 text-primary" />
                Knockout Stage: Ice & Fire
              </h2>
              
              <div className="space-y-6">
                <div className="bg-card border rounded-lg p-5">
                   <h3 className="font-bold text-lg mb-3 text-foreground">LPL's "Final Four" Drought</h3>
                   <p className="text-sm text-muted-foreground leading-relaxed">
                     The Quarterfinals sealed LPL's fate. Although <strong>AL</strong> and <strong>TES</strong> reached the top 8, they were systematically dismantled by T1 and GEN respectively. For the first time in years, no LPL team reached the Semifinals, leaving the home crowd in Chengdu to witness an all-LCK climax.
                   </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-card border rounded-lg p-4">
                    <h4 className="font-bold text-primary mb-2">T1's Royal Road</h4>
                    <p className="text-xs text-muted-foreground">
                      T1 marched through the bracket with terrifying efficiency, crushing LPL hopes by eliminating AL and TES. Their path to the finals was a demonstration of perfect macro and mental fortitude.
                    </p>
                  </div>
                  <div className="bg-card border rounded-lg p-4">
                    <h4 className="font-bold text-primary mb-2">KT's Miracle Run</h4>
                    <p className="text-xs text-muted-foreground">
                      KT Rolster (LCK #3) became the tournament's dark horse. They upset CFO and then stunned GEN in the Semifinals, defying all odds to set up a civil war final against T1.
                    </p>
                  </div>
                </div>

                {/* Chovy Narrative */}
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />
                  <h3 className="font-bold text-purple-400 mb-2 flex items-center gap-2">
                    <Star className="w-4 h-4" /> The "Chovy" Dilemma
                  </h3>
                  <p className="text-sm text-muted-foreground italic">
                    "Great in the league, invisible at Worlds."
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    In the Semifinal against KT, GEN's superstar mid laner <strong>Chovy</strong> once again faced criticism for fading in high-stakes international moments. His inability to translate domestic dominance into World Championship success—his recurring "demon"—was a key factor in GEN's upset loss and KT's miraculous ascension.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Key Moments */}
            <motion.section variants={itemVariants}>
                <h3 className="font-bold text-lg mb-4 text-foreground flex items-center gap-2">
                   <Star className="w-4 h-4 text-yellow-500" /> Key Moments: Defining Battles
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Game 1 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">T1 3-2 AL</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Quarterfinals</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The final extinguishment of LPL's hope. AL fought T1 for 5 games again, pushing them to the edge. But T1 won with stable late-game macro, securing Hextech Soul, and winning with Milio & Ashe poke comp, ending LPL's advancement hopes.
                    </p>
                  </div>


                  {/* Game 2 */}
                  <div className="bg-card border rounded-lg p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">KT 3-1 GEN</h4>
                      <span className="text-xs font-mono bg-muted px-2 py-1 rounded">Semifinals</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      The ultimate dark horse counterattack and proof of "demons". LCK #3 KT overturned GEN, who swept MSI & EWC and was the favorite. Veteran BDD burned himself to suppress "TOP1" Chovy, peaking the "overestimated" discussion and creating an LCK civil war final.
                    </p>
                  </div>
                </div>
            </motion.section>

            {/* Grand Finals Detail */}
            <motion.section variants={itemVariants}>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Crown className="w-6 h-6 text-yellow-500" />
                Grand Finals: The Dynasty Continues
              </h2>
              
              <div className="bg-gradient-to-r from-zinc-900 to-zinc-800 border border-yellow-500/30 rounded-lg p-6 text-center mb-8">
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 mb-6">
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-1">T1</div>
                    <div className="text-xs text-yellow-500 font-bold">CHAMPION</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="text-5xl font-black text-yellow-500 tracking-wider">3 : 1</div>
                    <div className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Bo5 Series</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-gray-400 mb-1">KT</div>
                    <div className="text-xs text-gray-500 font-bold">RUNNER-UP</div>
                  </div>
                </div>
                
                <div className="text-left bg-black/20 rounded p-4 border border-white/5">
                  <p className="text-sm text-gray-300 leading-relaxed text-center">
                    In Chengdu, T1 defeated KT Rolster to claim their <strong>6th World Championship</strong> and completed a historic "Three-Peat" (2023, 2024, 2025). The victory reasserted LCK's absolute rule over the Summoner's Rift.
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
                         src="/images/gumayusi-fmvp.webp" 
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
                        Gumayusi
                      </h3>
                      <p className="text-lg text-muted-foreground font-medium flex items-center justify-center md:justify-start gap-2">
                        Lee Min-hyung <span className="w-1 h-1 rounded-full bg-zinc-600"/> AD Carry
                      </p>
                    </div>

                    <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
                      The unwavering carry of T1. Gumayusi's performance in the finals was absolute perfection. 
                      His ability to output massive damage while surviving critical situations on <span className="text-white font-bold">Varus</span>, <span className="text-white font-bold">Ashe</span>, and <span className="text-white font-bold">Xayah</span> secured T1's historic sixth title.
                      In particular, his crucial Miss Fortune ultimate in the fifth game helped T1 secure victory in a key team fight.
                    </p>

                    <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
                      {['Varus', 'Ashe', 'Xayah'].map((champ) => (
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
            
            {/* FMVP Card */}
            <motion.section variants={itemVariants}>
              <div className="bg-gradient-to-br from-red-950 to-black border border-red-500/50 rounded-xl p-6 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-30 transition-opacity">
                  <Trophy className="w-24 h-24 text-red-500" />
                </div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black uppercase tracking-wider mb-4">
                    <Star className="w-3 h-3" /> Finals MVP
                  </div>
                  <h3 className="text-4xl font-black text-white italic mb-1">GUMAYUSI</h3>
                  <p className="text-red-500 font-medium text-sm mb-4">Bot Laner • T1</p>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Consistent, clutch, and unshakeable. Gumayusi's performance in the finals was flawless, earning him the FMVP honors and solidifying his legacy as one of the greatest AD Carries of all time.
                  </p>
                </div>
              </div>
            </motion.section>

            {/* Teams */}
            <motion.section variants={itemVariants}>
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5" /> Final Standings
              </h3>
              <div className="space-y-3">
                {[
                  { region: 'LCK', team: 'T1', tag: 'T1', logo: '/images/t1-logo.svg', color: 'border-l-orange-500', desc: 'Champion (6th Title)' },
                  { region: 'LCK', team: 'KT Rolster', tag: 'KT', logo: '/images/kt-rolster-1.svg', color: 'border-l-orange-500', desc: 'Runner-up (Cinderella Run)' },
                  { region: 'LCK', team: 'GEN.G', tag: 'GEN', logo: '/images/geng-1.svg', color: 'border-l-orange-500', desc: 'Semifinalist' },
                  { region: 'LPL', team: 'Top Esports', tag: 'TES', logo: '/images/tes-logo.png', color: 'border-l-red-500', desc: 'Quarterfinalist' },
                  { region: 'LPL', team: 'Anyone\'s Legend', tag: 'AL', logo: '/images/al-logo.png', color: 'border-l-red-500', desc: 'Quarterfinalist' },
                  { region: 'LPL', team: 'Bilibili Gaming', tag: 'BLG', logo: '/images/blg-logo.png', color: 'border-l-red-500', desc: '16th (Swiss Exit)' },
                  { region: 'LPL', team: 'HLE', tag: 'hle', logo: '/images/hle-logo.png', color: 'border-l-red-500', desc: '8th ' },
                ].map((t) => (
                  <div key={t.tag} className={`bg-card border shadow-sm rounded-r-md p-3 flex items-center justify-between border-l-4 ${t.color}`}>
                    <div>
                      <div className="font-bold text-sm">{t.team}</div>
                      <div className="text-xs text-muted-foreground">{t.desc}</div>
                    </div>
                    {t.logo.endsWith('svg') || t.logo.endsWith('png') ? (
                       <img src={t.logo} alt={t.tag} className="w-8 h-8 object-contain" />
                    ) : (
                        <span className="font-bold text-muted-foreground">{t.tag}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Info Card */}
            <motion.section variants={itemVariants}>
              <div className="bg-red-900/10 border border-red-500/20 rounded-lg p-4">
                <h4 className="font-bold text-red-500 text-sm mb-2 flex items-center gap-2">
                  <ChevronRight className="w-4 h-4" /> Season Summary
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  S15 concluded with LCK re-establishing total dominance, securing both finalist spots. Meanwhile, LPL suffered a historic regression, failing to place any team in the top 4.
                </p>
              </div>
            </motion.section>

          </div>
        </motion.div>
      </div>
    </>
  );
}
