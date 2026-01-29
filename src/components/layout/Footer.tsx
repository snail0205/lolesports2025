import { Link } from "react-router-dom"; 
import { Gamepad2, Facebook, Twitter, Instagram, Youtube } from "lucide-react"; 

const footerLinks = { 
  "Tournaments & Regions": [ 
    { label: "All Tournaments", href: "/tournaments" }, 
    { label: "Regional Leagues", href: "/regions" }, 
    { label: "First Stand 2025", href: "/tournaments/first-stand-2025" }, 
    { label: "MSI 2025", href: "/tournaments/msi-2025" },
    { label: "EWC 2025", href: "/tournaments/ewc-2025" },
    { label: "Worlds 2025", href: "/tournaments/worlds-2025" },
    { label: "1v1 LoL Strategy", href: "/tournaments/1v1-lol" },
  ], 
  "Teams & Content": [ 
    { label: "Pro Teams", href: "/teams" }, 
    { label: "Pro Players", href: "/players" }, 
    { label: "News & Articles", href: "/articles" }, 
    { label: "LoL Dolls Gallery", href: "/merchandise/lol-dolls" },
  ], 
  "About & Support": [ 
    { label: "About Us", href: "/about" }, 
    { label: "Contact Us", href: "/contact" }, 
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Preferences", href: "/cookies" },
    { label: "Disclaimer & Legal", href: "/disclaimer" }, 
  ], 
}; 

const socialLinks = [ 
  { icon: Facebook, href: "#", label: "Facebook" }, 
  { icon: Twitter, href: "#", label: "Twitter" }, 
  { icon: Instagram, href: "#", label: "Instagram" }, 
  { icon: Youtube, href: "#", label: "Youtube" }, 
]; 

export function Footer() { 
  return ( 
    <footer className="bg-black text-white"> 
      <div className="container py-12 md:py-16 mx-auto px-4"> 
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"> 
          {/* Brand */} 
          <div className="col-span-2 md:col-span-1"> 
            <Link to="/" className="flex items-center gap-2 mb-4"> 
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white"> 
                <Gamepad2 className="h-5 w-5" /> 
              </div> 
              <span className="font-serif text-xl font-medium">LOL Esports Info</span> 
            </Link> 
            <p className="text-white/80 text-sm leading-relaxed mb-4"> 
              Comprehensive coverage of League of Legends esports tournaments, teams, players, and news. Your ultimate guide to the competitive scene.
            </p> 
            <p className="text-white/60 text-xs leading-relaxed mb-6 border-l-2 border-primary/50 pl-3"> 
              <strong className="text-primary-foreground-white/80">Non-Profit Fan Site:</strong> This is an unofficial, non-commercial fan website. Not affiliated with or endorsed by Riot Games. 
            </p> 
            <div className="flex gap-3"> 
              {socialLinks.map((social) => ( 
                <a 
                  key={social.label} 
                  href={social.href} 
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors" 
                  aria-label={social.label} 
                > 
                  <social.icon className="h-4 w-4" /> 
                </a> 
              ))} 
            </div> 
          </div> 

          {/* Links */} 
          {Object.entries(footerLinks).map(([title, links]) => ( 
            <div key={title}> 
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wide text-primary/80"> 
                {title} 
              </h4> 
              <ul className="space-y-3"> 
                {links.map((link) => ( 
                  <li key={link.href}> 
                    <Link 
                      to={link.href} 
                      className="inline-flex min-h-11 items-center py-2 text-sm text-white/70 hover:text-white transition-colors" 
                    > 
                      {link.label} 
                    </Link> 
                  </li> 
                ))} 
              </ul> 
            </div> 
          ))} 
        </div> 

        {/* Bottom */} 
        <div className="mt-12 pt-8 border-t border-white/10"> 
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4"> 
            <div className="text-sm text-white/60 text-center sm:text-left"> 
              <p>© {new Date().getFullYear()} LOL Esports Fan Site. All rights reserved.</p> 
              <p className="text-xs text-white/50 mt-1"> 
                This is a non-profit fan website. Not affiliated with Riot Games. 
              </p> 
            </div> 
          </div> 
          <div className="mt-4 space-y-2"> 
            <p className="text-xs text-white/40 text-center sm:text-left"> 
              This website is a non-commercial, fan-created platform for educational and entertainment purposes only. 
              League of Legends and Riot Games are trademarks or registered trademarks of Riot Games, Inc. 
            </p> 
            <p className="text-xs text-white/40 text-center sm:text-left"> 
              All data is for reference only. For legal information, please see our{" "} 
              <Link to="/disclaimer" className="text-primary/80 hover:text-primary underline"> 
                Disclaimer & Legal Notice 
              </Link>. 
            </p> 
          </div> 
        </div> 
      </div> 
    </footer> 
  ); 
}
