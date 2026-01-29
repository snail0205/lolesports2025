import { Helmet } from 'react-helmet-async';
import { ScheduleSidebar } from '@/components/home/ScheduleSidebar';
import { HomeCarousel } from '@/components/home/HomeCarousel';
import { MatchList } from '@/components/home/MatchList';
import { NewsSidebar } from '@/components/home/NewsSidebar';
import { PlayerSpotlight } from '@/components/home/PlayerSpotlight';
import { TournamentCountdown } from '@/components/home/TournamentCountdown';
import { FanVote } from '@/components/home/FanVote';
import { Trivia } from '@/components/home/Trivia';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>LOL Esports - Schedule, Matches, News</title>
        <meta name="description" content="Live scores, schedules, and news for League of Legends esports." />
      </Helmet>
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <aside className="hidden lg:block shrink-0">
            <ScheduleSidebar className="border-r border-border/40 pr-6 h-full" />
          </aside>
          <main className="flex-1 min-w-0">
            <div className="mb-8">
              <h1 className="text-2xl font-bold mb-4 px-1">Events</h1>
              <TournamentCountdown />
              <HomeCarousel />
            </div>
            <MatchList />
            <PlayerSpotlight />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <FanVote />
              <Trivia />
            </div>
          </main>
          <aside className="hidden xl:block shrink-0">
            <NewsSidebar className="border-l border-border/40 pl-6 h-full" />
          </aside>
        </div>
      </div>
    </>
  );
}
