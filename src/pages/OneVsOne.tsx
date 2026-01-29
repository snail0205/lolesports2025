import { motion } from 'framer-motion';
import { useState } from 'react';
import { SEO } from '@/components/SEO';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Swords, Trophy, Target, Shield } from 'lucide-react';

export default function OneVsOne() {
  const [activeTab, setActiveTab] = useState('strategy');
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "1v1 LoL: The Ultimate Guide to Duel Tournaments & Strategy",
    "description": "Master the art of 1v1 in League of Legends. Learn the rules, best champions, and strategies for winning 1v1 LoL tournaments.",
    "articleSection": "Esports Guides",
    "keywords": "1v1 lol, league of legends 1v1, howling abyss 1v1, 1v1 tournament rules"
  };

  return (
    <>
      <SEO 
        title="1v1 LoL Tournaments & Strategy Guide | Prove Your Skill"
        description="Join the best 1v1 LoL tournaments. Learn the rules of engagement on Howling Abyss, top 1v1 champions, and strategies to dominate your opponent."
        canonical="/tournaments/1v1-lol"
        schema={schema}
      />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
            <Swords className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">1v1 LoL: The Proving Grounds</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            No junglers. No support diff. Just you, your opponent, and the Howling Abyss.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-gradient-to-br from-background to-accent/10 border-primary/20">
            <CardHeader>
              <Trophy className="w-8 h-8 text-yellow-500 mb-2" />
              <CardTitle>Win Conditions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm md:text-base">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  First Blood (1 Kill)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  First Tower (Turret)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  100 CS (Creep Score)
                </li>
              </ul>
            </CardContent>
          </Card>
          
          <Card className="bg-gradient-to-br from-background to-accent/10 border-primary/20">
            <CardHeader>
              <Target className="w-8 h-8 text-red-500 mb-2" />
              <CardTitle>Top Champions</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Meta picks for 2025:</p>
              <div className="flex flex-wrap gap-2">
                {['Caitlyn', 'Lucian', 'Yone', 'Yasuo', 'Darius', 'Akali'].map(champ => (
                  <span key={champ} className="px-3 py-1 bg-secondary rounded-full text-xs font-bold">
                    {champ}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-background to-accent/10 border-primary/20">
            <CardHeader>
              <Shield className="w-8 h-8 text-blue-500 mb-2" />
              <CardTitle>Ruleset</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm md:text-base">
                <li className="flex items-center gap-2">Map: Howling Abyss</li>
                <li className="flex items-center gap-2">Blind Pick / Draft</li>
                <li className="flex items-center gap-2">Recall Allowed</li>
                <li className="flex items-center gap-2">No Jungle Camps</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid w-full grid-cols-2 mb-8 bg-muted p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('strategy')}
              className={`py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === 'strategy' 
                  ? 'bg-background shadow text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Strategy Guide
            </button>
            <button
              onClick={() => setActiveTab('tournaments')}
              className={`py-2 text-sm font-medium rounded-md transition-all ${
                activeTab === 'tournaments' 
                  ? 'bg-background shadow text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Upcoming Tournaments
            </button>
          </div>
            
          {activeTab === 'strategy' && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
              <h2 className="text-2xl font-bold mb-4">How to Win at 1v1 LoL</h2>
              <div className="prose dark:prose-invert max-w-none">
                <h3>1. Know Your Win Condition</h3>
                <p>
                  If you picked Caitlyn, you are playing for CS or First Tower. Do not force an all-in against a Darius unless you have whittled him down. 
                  Conversely, if you are playing a diver like Irelia, you need to kill before they reach 100 CS.
                </p>
                <h3>2. Summoner Spells Matter</h3>
                <p>
                  Flash is mandatory. The second spell defines your playstyle:
                </p>
                <ul>
                  <li><strong>Ignite:</strong> Kill pressure. Standard for assassins/bruisers.</li>
                  <li><strong>Barrier/Exhaust:</strong> Survival. Great for ADCs vs Burst.</li>
                  <li><strong>Snowball (Mark):</strong> Engage tool for melees to close the gap on ranged opponents.</li>
                </ul>
                <h3>3. Wave Management</h3>
                <p>
                  In 1v1, the wave is everything. Freezing is less effective because you want to pressure plates, but crashing a big wave allows you to recall and buy without losing CS. 
                  Remember: XP advantage in a 1v1 is massive. Reaching level 6 first is often a guaranteed kill.
                </p>
              </div>
            </div>
          )}
            
          {activeTab === 'tournaments' && (
            <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
              {[
                { name: "Red Bull Solo Q 2025 Qualifier", date: "Feb 15, 2025", prize: "$5,000", status: "Open" },
                { name: "Community 1v1 Night", date: "Weekly (Fri)", prize: "RP Prizes", status: "Open" },
                { name: "Pro 1v1 Showmatch: Faker vs Chovy", date: "Mar 01, 2025", prize: "Charity", status: "Upcoming" }
              ].map((tourney, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-lg bg-card hover:bg-accent/50 transition-colors">
                  <div>
                    <h3 className="font-bold text-lg">{tourney.name}</h3>
                    <p className="text-sm text-muted-foreground">{tourney.date} • Prize: {tourney.prize}</p>
                  </div>
                  <Button variant={tourney.status === "Open" ? "default" : "secondary"}>
                    {tourney.status === "Open" ? "Register" : "Notify Me"}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
