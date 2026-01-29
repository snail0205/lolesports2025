import { Helmet } from 'react-helmet-async';
import { Target, Users, Globe, Trophy, Zap, Heart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us - LOL Esports Info</title>
      </Helmet>
      
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-primary/10 to-background py-16 md:py-24">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            We Are <span className="text-primary">LOL Esports Info</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Your ultimate companion for the League of Legends competitive scene. 
            From regional skirmishes to the World Championship, we bring the excitement of esports directly to you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 space-y-16">
        
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Target className="w-8 h-8 text-primary" />
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To provide the most comprehensive, accurate, and accessible League of Legends esports data to fans worldwide. 
              We believe that every match tells a story, and our goal is to help you follow every twist and turn of that narrative.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Globe className="w-8 h-8 text-primary" />
              Our Vision
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To build a global community where fans from every region can come together to celebrate the highest level of competitive play. 
              We envision a world where esports stats and history are as revered and documented as traditional sports.
            </p>
          </div>
        </div>

        {/* What We Offer */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-12">What We Offer</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  Tournament Coverage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  In-depth tracking of major events including Worlds, MSI, EWC, and regional leagues like LPL, LCK, LEC, and LTA.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-blue-500" />
                  Team & Player Profiles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Detailed statistics, career history, and transfer news for your favorite pro teams and legendary players.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-purple-500" />
                  Live Updates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Real-time scores, schedules, and standings to ensure you never miss a moment of the action.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Community Section */}
        <div className="bg-card rounded-2xl p-8 md:p-12 text-center border">
          <Heart className="w-12 h-12 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Built by Fans, For Fans</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            This project is a labor of love. We are a non-profit initiative driven by our passion for the game. 
            We rely on community support and feedback to keep improving.
          </p>
        </div>
      </div>
    </>
  );
}
