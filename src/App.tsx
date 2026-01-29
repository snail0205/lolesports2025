import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import Home from '@/pages/Home';
import Tournaments from '@/pages/Tournaments';
import Teams from '@/pages/Teams';
import Players from '@/pages/Players';
import PlayerProfile from '@/pages/PlayerProfile';
import Regions from '@/pages/Regions';
import RegionProfile from '@/pages/RegionProfile';
import Articles from '@/pages/Articles';
import ArticleDetail from '@/pages/ArticleDetail';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import Cookies from '@/pages/Cookies';
import Disclaimer from '@/pages/Disclaimer';
import FirstStand2025 from './pages/FirstStand2025';
import MSI2025 from './pages/MSI2025';
import EWC2025 from './pages/EWC2025';
import Worlds2025 from './pages/Worlds2025';
import LoLDolls from './pages/LoLDolls';
import OneVsOne from './pages/OneVsOne';
import NotFound from '@/pages/NotFound';

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-background text-foreground">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tournaments" element={<Tournaments />} />
              <Route path="/tournaments/first-stand-2025" element={<FirstStand2025 />} />
              <Route path="/tournaments/msi-2025" element={<MSI2025 />} />
              <Route path="/tournaments/ewc-2025" element={<EWC2025 />} />
              <Route path="/tournaments/worlds-2025" element={<Worlds2025 />} />
              <Route path="/tournaments/1v1-lol" element={<OneVsOne />} />
              <Route path="/merchandise/lol-dolls" element={<LoLDolls />} />
              <Route path="/teams" element={<Teams />} />
              <Route path="/players" element={<Players />} />
              <Route path="/players/:id" element={<PlayerProfile />} />
              <Route path="/regions" element={<Regions />} />
              <Route path="/regions/:id" element={<RegionProfile />} />
              <Route path="/articles" element={<Articles />} />
              <Route path="/articles/:id" element={<ArticleDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
