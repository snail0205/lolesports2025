import type { Tournament, Team, Region, Match, News } from '@/types';

export const regions: Region[] = [
  {
    id: 'lck',
    name: 'LCK',
    slug: 'lck',
    description: 'League of Legends Champions Korea',
    logo: '/images/LCK-icon.png',
  },
  {
    id: 'lpl',
    name: 'LPL',
    slug: 'lpl',
    description: 'League of Legends Pro League (China)',
    logo: '/images/LPL-icon.png',
  },
  {
    id: 'lec',
    name: 'LEC',
    slug: 'lec',
    description: 'League of Legends European Championship',
    logo: '/images/LEC-icon.png',
  },
  {
    id: 'lcp',
    name: 'LCP',
    slug: 'lcp',
    description: 'League of Legends Championship of The Pacific',
    logo: '/images/LCP-icon.png',
  },
  {
    id: 'lta',
    name: 'LTA',
    slug: 'lta',
    description: 'League of Legends Championship of The Americas',
    logo: '/images/LTA-icon.png',
  }
];

export const tournaments: Tournament[] = [
  {
    id: 'first-stand',
    name: 'First Stand',
    slug: 'first-stand',
    description: 'The first international tournament to adopt a bilateral fearless draft format.',
    startDate: '2025-03-10',
    endDate: '2025-03-16',
    image: '/images/FirstStandTournament-1.jpg',
    location: 'Seoul LoL Park',
  },
  {
    id: 'msi',
    name: 'Mid-Season Invitational',
    slug: 'msi',
    description: 'The premier mid-season global showdown featuring 10 elite teams.',
    startDate: '2025-06-28',
    endDate: '2025-07-13',
    image: '/images/MSI-1.jpg',
    location: 'Pacific Coliseum, Vancouver',
  },
  {
    id: 'ewc',
    name: 'Esports World Cup',
    slug: 'ewc',
    description: 'The Esports World Cup in Riyadh, Saudi Arabia.',
    startDate: '2025-07-17',
    endDate: '2025-07-20',
    image: '/images/ewclol-1.jpg',
    location: 'Riyadh, Saudi Arabia',
  },
  {
    id: 'worlds',
    name: 'World Championship',
    slug: 'worlds',
    description: 'Earn Your Legacy',
    startDate: '2025-10-14',
    endDate: '2025-11-09',
    image: '/images/worldChampionship.webp',
    location: 'Beijing, Shanghai, Chengdu',
  },
  {
    id: 'one-vs-one',
    name: '1v1 LoL Showdown',
    slug: 'one-vs-one',
    description: 'The ultimate test of individual skill. Proving grounds for the best duelists.',
    startDate: '2025-02-15',
    endDate: '2025-12-31',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000',
    location: 'Howling Abyss (Online)',
  },
];

export const teams: Team[] = [
  {
    id: 't1',
    name: 'T1',
    slug: 't1',
    region: 'LCK',
    logo: '/images/t1-logo.svg',
    trophyImage: '/images/wordchampionship-trophy.jpg',
    description: 'The most decorated team in League of Legends history.',
    roster: [
      { 
        id: 'doran', 
        ign: 'Doran', 
        name: 'Choi Hyeon-joon', 
        role: 'Top',
        isHidden: true 
      },
      { 
        id: 'oner', 
        ign: 'Oner', 
        name: 'Mun Hyeon-jun', 
        role: 'Jungle',
        image: '/images/oner-2025.jpeg',
        bio: 'The engine of T1, known for his aggressive early game and mechanical prowess on Lee Sin.',
        signatureChampions: ['Lee Sin', 'Viego', 'Nocturne'],
        annualSummary: `In 2025, Oner underwent the most significant transformation of his career: evolving from a "jungle whiz" known for his mechanics and aggressive playstyle into the most reliable "anchor of rhythm" and "key player" for the T1 dynasty. During a turbulent season marked by Zeus' departure and bot lane rotations, his mid-jungle synergy with Faker became the cornerstone of the defending champions' resilience. His theme for the year was "maturity," reflected not only in more precise jungle routes and gank timing but also in his composure under pressure and decisive leadership in adversity.

Oner's technical skills became more comprehensive this season. He can effectively use champions like Vi and Poppy as initiators, and skillfully employ tempo-oriented junglers like Maokai and Sejuani to create safe lanes. His greatest improvement lies in his exceptional map control and consistent mid-game decision-making. In numerous stalemates at Worlds, his keen intuition consistently helped T1 steal or control crucial strategic points. In the fourth game of the semifinals against KT, with his team on the verge of elimination, he played Nocturne, diving into the dragon pit twice in succession and stealing Baron Nashor from the opponent with precise Smite, delivering a "savior"-level performance that perfectly demonstrated his current mental fortitude and crucial abilities.

As the last jungler of the "T1 generation," Oner demonstrated pragmatic leadership after winning the championship. Facing the new season with Gumayusi gone, he realistically set the team's goal as "making it to Worlds." This wasn't a lack of ambition, but rather a clear understanding of the challenges of rebuilding after experiencing his peak. In 2025, Oner proved himself to be one of the league's top and most reliable build-up junglers with an FMVP trophy (though ultimately won by a teammate, his multiple nominations proved his value) and a championship trophy. He has grown from a top carry alongside Faker into a pillar of the team capable of standing alone and stabilizing the dynasty's foundation.`
      },
      { 
        id: 'faker', 
        ign: 'Faker', 
        name: 'Lee Sang-hyeok', 
        role: 'Mid',
        image: '/images/faker-1.webp',
        bio: 'The Unkillable Demon King. 6x World Champion. Widely considered the greatest League of Legends player of all time.',
        signatureChampions: ['Azir', 'Orianna', 'Ryze', 'LeBlanc', 'Ahri'],
        annualSummary: `Faker — The Eternal Benchmark: The Absolute Core of the Three-Time World Championship Dynasty

In 2025, Faker's very existence became the benchmark for League of Legends esports. Amidst doubts about the departure of star top laner Zeus and the team's fourth-seeded title defense, his stability as leader and tactical core was fundamental to T1's unprecedented three-peat at the World Championship. That year, he was no longer just one of the strongest mid laners, but transformed into the team's "central nervous system" and "spiritual anchor," defining a new height in esports career lifespan at the age of 28.

Technically, Faker demonstrated extreme role flexibility and tactical sacrifice. When the meta required him to play late-game carries like Azir or Orianna, he remained a world-class damage dealer and teamfight initiator. When the team needed tempo support, his champions like Taliyah and Galio perfectly controlled the overall game. In the Swiss system and knockout stages, the deep-seated tactical counters and psychological pressure he displayed against LPL teams became T1's most intangible advantage. His key improvement lies in his complete integration of individual skill into the team system, with victory always being the sole priority in his decisions. This selfless, top-tier wisdom cannot be captured by data.

The most representative chapter of the season was undoubtedly the decisive game against AL in the quarterfinals of the World Championship. When the team was stuck in a stalemate in the mid-game and disagreements arose in the voice communication, Faker, with absolute calm and authority, directed the team to abandon high-risk team fights and instead execute his signature vision control and minion wave manipulation. Ultimately, it was this extraordinary discipline and patience that allowed T1 to capitalize on AL's mistakes, and Faker, through the Electro Dragon Soul, relentlessly whittled them down, securing the victory. This game was a microcosm of his value throughout the year: in the midst of chaos, he was the "battlefield brain" who could see the only path to victory.

In 2025, Faker made legend a constant. He not only transformed his undefeated record against LPL teams in international BO5s into a symbol of despairing dominance, but also proved that age and roster changes are not insurmountable obstacles in the face of absolute experience, wisdom, and the will to win. He added the most dazzling jewel to his crown as the "greatest person in history"—a solid three-peat dynasty built around him. His performance set a new benchmark for "greatness."`
      },
      { 
        id: 'gumayusi', 
        ign: 'Gumayusi', 
        name: 'Lee Min-hyeong', 
        role: 'ADC',
        image: '/images/gumayusi-1.jpg',
        bio: 'A mechanically gifted ADC known for his confidence and ability to carry late game teamfights.',
        signatureChampions: ['Jinx', 'Aphelios', 'Varus', 'Caitlyn'],
        annualSummary: `Gumayusi — The Unyielding Ice Arrow: From Bench to FMVP – A Legendary Journey

2025 was a year of dramatic twists and turns for Gumayusi, a season filled with moments straight out of a manga. At the beginning of the year, as a two-time champion ADC, he unexpectedly faced a rotation crisis, even being benched. However, it was this slump that ignited his indomitable spirit. Declaring, "I, Gumayusi, am a man who doesn't know what giving up is!", he not only reclaimed his starting position but also evolved into T1's most lethal weapon on the world stage, ultimately winning the FMVP and achieving a three-peat with his team. His story this year is the ultimate testament to resilience, self-affirmation, and the ability of a top-tier marksman to carry the team.

From a technical perspective, Gumayusi transformed from an "excellent marksman" to a "game-changer" this year. His champion pool covers the meta: whether it's traditional carries like Aphelios and Jinx, or utility picks like Ashe and Ziggs, he consistently delivers high tactical value. His biggest improvement lies in his positioning, damage output, and survivability in mid-to-late game team fights. In the high-pressure environment of the playoffs, he repeatedly showcased his ability to dance on the edge of a knife and maximize his damage output. In the quarterfinals against AL, he almost single-handedly carried the team, earning MVP three times out of five games. His explosive damage with Varus and Kai'Sa was crucial to T1's narrow escape. On the Chengdu finals stage, his Miss Fortune barrage consistently found perfect angles, and his Kalista's relentless pursuit of victory repeatedly proved to be a game-changer initiating team fights. He's no longer the occasionally aggressive young man, but a perfectly balanced carry who strikes fear into the hearts of his opponents.

However, Gumayusi's 2025 wasn't all highlights. His fluctuating form and rotations at the start of the season exposed potential instability issues in his early adaptation to the meta. This makes his World Championship breakout even more legendary—he withstood immense internal competition and external skepticism, achieving self-redemption in the most hardcore way. After winning the championship, he made a major decision in his career: leaving T1, the team that made him who he is, and transferring to the ambitious HLE. This decision demonstrates his ambition to seek new challenges and continue to prove his leadership in a different system. This move carries both risks and opportunities, meaning he needs to break away from the mature tactical protection of T1 and truly independently shoulder the core responsibility for the success or failure of a "super team."

In conclusion, Gumayusi's 2025 was a complete story of a hero's return. He emerged from a substitute crisis, ascended to the top of the world with an undisputed FMVP-level performance, and ultimately bravely chose a new path. He not only proved himself to be one of the world's top ADCs, but also demonstrated the mental attributes required of a top professional player. In the new year, at HLE, he will face the transformation from a "championship puzzle piece" to a "team cornerstone," and his performance will directly determine the ceiling of this new powerhouse.`
      },
      { 
        id: 'keria', 
        ign: 'Keria', 
        name: 'Ryu Min-seok', 
        role: 'Support',
        image: '/images/keria-1-2025.jpg',
        bio: 'A support prodigy with an incredibly deep champion pool and playmaking ability.',
        signatureChampions: ['Thresh', 'Pyke', 'Lux', 'Bard'],
        annualSummary: `For T1 support player Keria, 2025 was a year of continuous self-calibration and evolution under peak standards. As the team's long-term starting support, he remained one of the most important "central players" in T1's tactical system, shouldering multiple responsibilities including laning command, vision control, team fight initiation, and on-the-spot decision-making. Throughout the 2025 season, Keria maintained an extremely high attendance rate, consistently appearing in the LCK league and international tournaments. Statistically, he maintained his consistently top-level performance, consistently ranking among the league's best in key support metrics such as vision per minute, team fight participation rate, and assists. His KDA remained significantly competitive among players in the same position. In terms of champion pool, he switched seamlessly between traditional hard supports and utility supports. Initiation champions such as Rakan, Nautilus, and Braum remained crucial to T1's mid-game tempo, while the frequent appearances of high-mechanic and high-decision-forgiving champions like Lena and Bard reflected the high level of trust the coaching staff and teammates had in his individual abilities. Compared to 2024, Keria in 2025 adopted a more restrained laning style, reducing high-risk trades and instead building advantages through more refined wave management and jungle synergy. This significantly improved T1's stability in the bottom half of the map. In team fights, he remained one of T1's most responsible players, repeatedly opening up opportunities for the team through decisive initiations and counter-attacks in crucial resource fights. In terms of communication, Keria further strengthened his role as a "second shot" in the 2025 season. His improved macro-level judgment was evident in in-game voice chat and public interviews; he no longer focused solely on the bottom lane perspective but participated more in discussions about map resources and opponent movements, helping Faker and the coaching staff make more accurate overall judgments. Although he missed out on the FMVP, his contribution to the team's championship was undisputed.`
      },
      { id: 'duro', ign: 'Duro', name: 'Joo Min-kyu', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'geng',
    name: 'Gen.G',
    slug: 'geng',
    region: 'LCK',
    logo: '/images/geng-1.svg',
    trophyImage: '/images/msi-champion-trophy.jpg',
    description: 'A star-studded juggernaut, built to dominate any meta',
    roster: [
      { id: 'kiin', ign: 'Kiin', name: 'Kim Gi-in', role: 'Top', isHidden: true },
      { 
        id: 'canyon', 
        ign: 'Canyon', 
        name: 'Kim Geon-bu', 
        role: 'Jungle', 
        image: '/images/canyon-1-2025.webp',
        annualSummary: `In 2025, Canyon's "King of the Jungle" aura completely faded. After transferring to the super team GEN.G, he not only failed to become the helmsman but also became the most disappointing "passenger." The keywords for the year were: slump, lost rhythm, and erratic mechanics. At the beginning of the year, during the LCK playoffs, he was criticized for "not knowing what he was doing," lagging behind his opponents in jungle planning and ganking rhythm, and being completely outmatched in his lane. This set the tone for his mediocre year.

On the crucial stage of the World Championship, his problems were exposed. In the third game of the quarterfinals against HLE, his Skarner delivered an "epic" disastrous play: attempting to traverse terrain with the Rift Herald, he miscalculated and crashed into a wall, resulting in an instant collapse for his team. Such low-level, irrational judgment errors permeated his entire season. In GEN's system, centered around Chovy and Ruler, his role was reduced to "resource control" rather than proactively creating tempo. This led him to frequently indulge in "farming without ganking," and in crucial moments where the jungle needed to carry the game, he had long lost his former "heavenly star" ability, appearing mediocre and powerless.

Ultimately, GEN was eliminated in the semifinals of the World Championship. Although Canyon chose to renew his contract, claiming a desire to win a world championship with his teammates, 2025 was undoubtedly a year of severe damage to his professional reputation. He went from a game-defining genius jungler to a system piece reliant on the mid and bot lane carries, or even an unstable weak link.`
      },
      { 
        id: 'chovy', 
        ign: 'Chovy', 
        name: 'Jeong Ji-hoon', 
        role: 'Mid',
        image: '/images/chovy-1-2025.jpeg',
        bio: 'The Church of Chovy. Renowned for his unparalleled laning stats and CS numbers.',
        signatureChampions: ['Yone', 'Azir', 'Ahri', 'Sylas'],
        annualSummary: `For Chovy, 2025 was a rollercoaster ride from "god-like" status to "doubt," a year marked by a misalignment between his peak individual skill and the team's ultimate goals. His first half of the year was near-perfect, leading GEN.G to a terrifying dominance in the LCK and securing the MSI championship with an undisputed performance, seemingly heralding the official arrival of "Chovy's Year." His textbook-perfect laning dominance, his unparalleled CS and gold, and his unfathomable champion pool defined what it meant to be the "mid-lane ceiling." However, all of this was cast with even greater questions at the World Championship at the end of the year. As the undisputed top favorite to win both MSI and EWC, he was shockingly eliminated by KT in the semifinals, and the label of "big-game choker" once again became his defining characteristic for the year. His 2025 was a year of two sides: a god of skill and a prisoner of inner demons.

On a technical level, Chovy reached new heights in his career. His laning maneuvers are nothing short of an art; he consistently locks down opponents in the mid lane through masterful trades and understanding of minion waves. His farming ability is the cornerstone of GEN.G's tactical system, allowing the team to consistently enter the mid-game with an economic lead. At MSI, his Ahri, Taliyah, and other champions showcased his versatility, demonstrating not only farming prowess but also the ability to drive the entire game's tempo. However, this "safe operation" model centered around him exposed its limitations in the high-pressure knockout stages of the World Championship. When faced with KT's relentless aggressive play and BDD's reckless, all-or-nothing style, GEN.G's meticulous machine faltered. Chovy's choices often leaned towards "more correct" minion and resource trades, rather than risking opening up opportunities amidst uncertainty. This style, based on absolute rational calculation, is flawless when ahead, but can appear hesitant and passive when behind or in a stalemate.

In the crucial World Championship semifinals against KT, Chovy didn't exhibit any mechanics lapses, but his impact was completely overshadowed by the opposing mid laner, BDD. In crucial team fights, BDD's Azir and Yone repeatedly launched devastating initiations, but Chovy failed to respond with equal intensity to save the team. This perfectly illustrates the most pointed criticism he faced: when he needed to transcend "correctness" and carry the team to victory with individual heroism, he often disappeared from the spotlight. His annual statistics remain impressive, and his MSI championship is a heavy prize, but esports history is ultimately defined by the World Championship. In 2025, Chovy proved himself to be one of the world's strongest "players," yet he couldn't shake off the title of "greatest contender." He conquered the regular season and the mid-season, but once again succumbed to his inner demons and the highest expectations, leaving behind the ultimate question of leadership qualities and absolute ability to win tough battles, a question to be answered in 2026.`
      },
      { 
        id: 'ruler', 
        ign: 'Ruler', 
        name: 'Park Jae-hyuk', 
        role: 'ADC', 
        image: '/images/ruler-1-2025.jpg',
        annualSummary: `For Ruler, 2025 was a grand "return of the king." After a two-year absence, he officially announced his return to the starting point of his professional career—GEN—at the end of 2024. For him, this was far more than a simple transfer; it was a prodigal son returning home. As he himself said, "GEN was, and always will be, home." This return was a serendipitous mutual journey. GEN's management had been eagerly anticipating his return and hoped he would finish his professional career with GEN, while Ruler himself returned to this familiar stage with a desire to prove himself and the same excitement he felt during his debut in 2016. Upon his return, he signed a three-year long-term contract with GEN, demonstrating their shared unwavering confidence in the future.

Back in the LCK, Ruler quickly became the most consistent offensive weapon for GEN's super team. He and his teammates dominated the league, and in the 2025 LCK Summer Split Finals, he won the Finals MVP award for his outstanding performance throughout the series, especially his crucial Baron steal with Xayah. This honor is of extraordinary significance, making him the first player in League of Legends history to win the Finals MVP award in both the LCK and LPL, two top-tier regions, providing the most hardcore proof of his individual skill and legendary career. His journey didn't end in Korea; on the international stage, he helped his team win the 2025 Mid-Season Invitational (MSI) and the Esports World Cup (EWC) League of Legends championships, adding another major trophy to his trophy cabinet. Particularly noteworthy is that during the MSI finals victory against T1, he repeatedly displayed the logo of his former team, JDG, as a tribute and expression of gratitude for his time in the LPL, frankly stating that that experience taught him a lot and helped him win the championship again, showcasing the delicate sentiments and high emotional intelligence of a world-class player.

In 2025, Ruler demonstrated extreme versatility and consistency in his skills. He could establish an advantage in the laning phase with champions like Lucian and Corki, and also deliver decisive blows in team fights with carry champions like Kai'Sa and Xayah. Compared to his earlier years, he now places greater emphasis on match statistics and details. This is perhaps another layer of refinement gained from his two years in the LPL, allowing him to continuously validate his top-tier performance through quantifiable results. In short, 2025 was a fulfilling and successful year for Ruler. He not only rediscovered his professional roots with "home" at its core, but also declared to the world, through a series of championships and milestone individual honors, that this veteran still stands at the pinnacle of the ADC position. His story is a magnificent chapter about return, proof, and an immortal competitive spirit.`
      },
      { id: 'duro', ign: 'Duro', name: 'Joo Min-kyu', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'blg',
    name: 'BLG',
    slug: 'blg',
    region: 'LPL',
    logo: '/images/blg-logo.png',
    description: 'A perennial LPL title contender with relentless aggression.',
    roster: [
      { 
        id: 'bin', 
        ign: 'Bin', 
        name: 'Chen Zebin', 
        role: 'Top',
        image: '/images/bin-1-2025.webp',
        bio: 'One of the best carry top laners in the world, known for his Jax and Camille.',
        signatureChampions: ['Jax', 'Camille', 'Gnar', 'Fiora'],
        annualSummary: `Bin — The Lone Sword: A Season Where Exceptional Laning Skills Couldn't Bring Team Victory

In 2025, Chen Zebin's year-long failures provided the cruelest commentary on the "lone wolf" top laner. He maintained world-class laning dominance, capable of achieving astonishing solo kills and CS lead with various warrior champions. However, all this individual brilliance paled in comparison to BLG's overall decline. That year, he was more like a lonely, broken sword completely disconnected from the team's rhythm—sharp, yet unable to sever the rope of victory. From the moment he lost his dominance in the first stage of the LPL, he and the team struggled, only managing to stumble into MSI thanks to adjustments in the jungle position. However, on the international stage, his "solo" philosophy was relentlessly tested: at MSI, BLG was first swept 3-0 by AL, his individual bravery meaningless against AL's coordinated attacks; then they were swept 3-0 by T1, his repeated attempts to create openings in the laning phase always ending in defeat due to his disconnect from the team. He also liked to make boastful statements before matches, vowing revenge against AL, only to be utterly defeated by AL, and then stripped of AL's championship title afterward, saying they were merely winners, not champions.

Even back in the LPL, in the second stage finals' 1-3 defeat to AL, while he might have had an advantage in lane, he couldn't translate it into a team victory; his aggressive pushing often became the team's Achilles' heel. Although BLG regained the league championship in the third stage through jungle rotation, Bin's "heavy on laning, light on coordination" style remained a vulnerability. This vulnerability finally surfaced at the World Championship. In the promotional video for the first day of the World Championship, he told his old rival T1, "T1, revenge is our destiny." However, right after making that bold statement, they were shockingly defeated by 100T, a team with a similar name to the third seed from North America, making it a truly laughable defeat. As the core top laner of the first seed, he completely lost on the world stage. He was obsessed with lane dominance and split pushing, but repeatedly got caught and killed due to lack of vision or misjudgment, turning his personal advantages into team disadvantages. When it was time for him to participate in team fights to decide the outcome, his teleports were often late or poorly positioned. Ultimately, BLG set a shameful record of being eliminated in the round of 16 as the first seed, and Bin's seemingly impressive laning stats became the biggest joke in the face of the team's crushing defeat. Bin in 2025 proved that in top-level competition, a "peerless weapon" that cannot integrate individual ability into the team and cannot make the necessary sacrifices and changes for the team's victory is far less valuable than a simple but reliable team cornerstone. His sword was still swift, but the direction it pointed was completely opposite to victory.`
      },
      { id: 'beichuan', ign: 'Beichuan', name: 'Yang Ling', role: 'Jungle', isHidden: true },
      { id: 'shadow', ign: 'Shadow', name: 'Zhao Zhiqiang', role: 'Jungle', isHidden: true },
      { 
        id: 'knight', 
        ign: 'knight', 
        name: 'Zhuo Ding', 
        role: 'Mid',
        image: '/images/knight-1-2025.jpg',
        bio: 'The Golden Left Hand. A mechanical genius mid laner from the LPL.',
        signatureChampions: ['Syndra', 'Ahri', 'Jayce', 'Sylas'],
        annualSummary: `Knight — The Fading of the "Golden Left Hand": From League Ace to Invisible on the International Stage

2025 was a year of collapse and a full-blown crisis of trust for Zhuo Ding. Once hailed as the "Golden Left Hand" and the face of LPL's domestic mid-laners, he completely exposed his vulnerability and limitations as a carry player under immense pressure this season. At the start of the season, he and BLG showed signs of fatigue, their dominance in the first stage of the LPL vanishing. The team struggled until the introduction of jungler Beichuan, barely managing to stabilize and secure a spot at MSI. However, this was only the beginning of an embarrassing situation. On the MSI stage, he was first completely crushed 3-0 by LPL's rising powerhouse AL, utterly silent in his lane; then he was swept 3-0 by old rivals T1, his usual league dominance disappearing completely against Faker, becoming nothing more than a background character. Returning to the second stage of the LPL, they were utterly crushed 1-3 by AL in the finals, finishing as runners-up, which clearly indicated a serious problem with BLG's core competitiveness.

Although in the third stage, BLG managed to reclaim the LPL annual championship and enter the World Championship as the number one seed by rotating junglers Shadow and Beichuan, this seemed more like a lucky result after internal league struggles than a demonstration of their true strength. Knight's performance at the World Championship was the ultimate footnote to their year-long failure. As the team's highest-paid and most heavily invested core player, he completely lost his way in the Swiss system and crucial knockout stages. His laning phase no longer consistently provided pressure, his roaming was often slow and inefficient, and when he needed to pick assassins or mage assassins to break the deadlock, his choices were always conservative. Ultimately, this highly anticipated number one seed ended with a humiliating "round of 16" finish. Knight's 2025 completely shattered his false label of "international champion," proving that he was merely a "greenhouse ace" who could only perform within the comfort zone of the league. When the team needed him to carry the ship against the wind, the motivation he provided was even less than that of an ordinary sailor. His mechanics may still be fluid, but his mentality and competitive spirit are no longer commensurate with the title of "world-class mid laner."`
      },
      { id: 'elk', ign: 'Elk', name: 'Zhao Jiahao', role: 'ADC', isHidden: true },
      { id: 'on', ign: 'ON', name: 'Luo Wenjun', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'hle',
    name: 'HLE',
    slug: 'hle',
    region: 'LCK',
    logo: '/images/hle-logo.png',
    trophyImage: '/images/first-stand-champion-trophy.jpg',
    description: 'A superteam on the rise, forged for international glory.',
    roster: [
      { 
        id: 'zeus', 
        ign: 'Zeus', 
        name: 'Choi Woo-je', 
        role: 'Top',
        image: '/images/zeus-1.jpg',
        bio: 'The Thunder God of Top Lane. FMVP of Worlds 2023.',
        signatureChampions: ['Jayce', 'Yone', 'Gnar', 'Aatrox'],
        annualSummary: `2025 was a pivotal year for Zeus, a year of significant transition and challenging adaptation in his career. After reaching the world championship with T1 and establishing a dynasty, he made a bold decision: to leave his comfort zone and join the ambitious HLE as a free agent. This choice carried the expectations of being the "greatest top laner of all time," and also the immense pressure of proving his independent carry ability within the new "super team." However, the ideal synergy didn't immediately translate into dominance on the field. That year, Zeus experienced the growing pains of transitioning from a cornerstone of a dynasty to a piece of a new system. His performance, much like Jayce in his champion pool, struggled to find a new rhythm with the team, navigating between the long-range pressure of his "cannon form" and the close-quarters combat of his "hammer form."

After transferring to HLE, Zeus didn't lose his top-tier mechanics and laning ability; he remained the super player capable of single-handedly tearing apart the top lane. The challenge lies in how his talent can be perfectly integrated into a new team centered around a mid-bottom duo (Zeka and Viper). During his time with T1, his synergy with Oner's top-jungle duo, along with Faker's overall strategic coordination, created ample room for him to maneuver and allow for tactical adjustments. However, at HLE, he needs to work on integrating with the stylistically different jungler Peanut and adapt to a resource allocation model that may no longer be solely focused on him. This systemic shift was particularly evident in crucial matches throughout the season. In some tense moments where he could have single-handedly turned the tide, he sometimes hesitated or became disconnected from the team, failing to convert lane advantages into unstoppable victories. Throughout the season, HLE's performance on the international stage fell short of pre-season expectations for a "super team," suffering early setbacks in important international tournaments. As one of the most prominent stars on the roster, Zeus, despite his individual highlights, undoubtedly shared the burden of this disappointment and the resulting criticism along with the team.

Therefore, 2025 will be a period of exploration for Zeus regarding new challenges related to "adaptation" and "leadership." He proved that his individual skill as a top player is a rare commodity in any system, but he also revealed that a great player not only needs to excel in a familiar system, but also needs to relearn how to lead the team to victory in a completely new, even uncomfortable, environment. The leap from T1's "god-like player" to HLE's "leader" was far more difficult than imagined. This year, he may not have been able to replicate the overwhelming dominance of the previous two years, but this experience may be a necessary tempering for his long-term career development. In 2025, Zeus is still searching for a new formula to forge his individual brilliance into a weapon for team victory. His story is far from over, and new challenges have just begun.`
      },
      { 
        id: 'peanut', 
        ign: 'Peanut', 
        name: 'Han Wang-ho', 
        role: 'Jungle', 
        image: '/images/peaunt-1.png',
        annualSummary: `Peanut — The Final Chapter of the Silver-Haired Prodigy: An Epic Exit Filled with Regret
                        In 2025, Peanut's ten-year professional career began with a brilliant Road to MSI championship trophy, but ultimately ended in tears and a long sigh in the quarterfinals of the World Championship. For this once spirited "silver-haired prodigy," regret was the sole theme throughout the year. At the beginning of the season, as HLE's core jungler, he led the team to lift the Road to MSI championship trophy, leading people to believe that this super team had finally found its captain, and he was only one step away from a professional grand slam. However, fate took an unexpected turn. In the crucial Road to MSI qualifiers, HLE was swept aside by their old rivals T1, and the door to the highest stage of the year slammed shut. This was merely the first heavy note in a symphony of regret.
                        Even greater disappointments followed. At the highly anticipated EWC (Esports World Cup), HLE, a favorite to win, unexpectedly fell to LPL's rising star AL in the quarterfinals. That series became Peanut's nightmare, with overseas commentators sharply pointing out that he was "completely a burden," the gap between him and the opposing jungler was insurmountable, and his disastrous performance made the team's star-studded lineup look lackluster. October arrived in Shanghai, the quarterfinals of the World Championship, Peanut's last chance before retirement. However, standing in his way was still the insurmountable wall of GEN, a wall he couldn't overcome throughout the entire season. 1-3, HLE fell again, and Peanut's final dance, amidst the audience's lament, "If the spring breeze has pity on the flowers, can it grant me youth again?", was forever frozen in time with a lonely silhouette. After the match, he tearfully confessed that this tournament would remain a regretful memory. From his unwavering determination at the beginning of the year to his disappointing exit at the end, Peanut's 2025 seemed like a delicate allegory, telling the story of the unbridgeable gap between talent, hard work, and luck in the world of esports. He brought with him the glory of seven LCK championships and a Summoner's Cup that he could never reach, drawing a regretful end to his playing career.`
      },
      { id: 'zeka', ign: 'Zeka', name: 'Kim Geon-woo', role: 'Mid', isHidden: true },
      { id: 'viper', ign: 'Viper', name: 'Park Do-hyeon', role: 'ADC', isHidden: true },
      { id: 'delight', ign: 'Delight', name: 'Yoo Hwan-joong', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'kt',
    name: 'KT',
    slug: 'kt',
    region: 'LCK',
    logo: '/images/kt-rolster-1.svg',
    description: 'The ultimate dark horse, who slayed the giant GEN to stamp their ticket to the Worlds final',
    roster: [
        { id: 'perfectt', ign: 'PerfectT', name: 'Lee Seung-min', role: 'Top', isHidden: true },
        { id: 'cuzz', ign: 'Cuzz', name: 'Moon Woo-chan', role: 'Jungle', isHidden: true },
        { 
          id: 'bdd', 
          ign: 'Bdd', 
          name: 'Gwak Bo-seong', 
          role: 'Mid', 
          image: '/images/bdd-1-2025.webp', 
          annualSummary:`Bdd — A Belated Awakening: The Epic Journey of the Dark Horse Knight If Peanut's 2025 was a tragedy, then Bdd's 2025 was a stirring ode to heroism. That year, he transformed into the most surprising dark horse knight in the LCK, driving the underdog KT machine, completing a legendary journey from struggle to awakening, and ultimately shaking the world. At the beginning of the season, KT was far from being a "strong team." In the LCK league and MSI qualifiers, they stumbled, constantly rotating their roster to finalize their starting lineup, their performance fluctuating wildly, as if groping for direction in a fog. However, the turning point quietly occurred later in the season. On the LCK annual finals playoff stage, KT experienced a complete awakening. With astonishing resilience, they battled the reigning league champions GEN for five games, ultimately defeating them. This victory was like a thunderclap, announcing the birth of a dark horse and igniting the long-dormant flame in the hearts of Bdd and his teammates.

The true legend unfolded on the stage of the World Championship. KT, seeded third, stormed into the semifinals under Bdd's leadership. They faced GEN, the reigning MSI and EWC champions, considered the world's best team, and Chovy, hailed as the world's best mid-laner. This ultimate challenge, seen as an upset, became Bdd's crowning achievement. He unleashed a terrifying champion pool: in the first game, his Yone was agile and fluid, securing first blood and leading his team to an early lead; in the third game, Azir, the Emperor of the Sands, repeatedly delivered devastating blows; in the decisive fourth game, his Cassiopeia, the Serpent Embrace, used precise petrifying gazes and poisonous plagues to utterly extinguish GEN's hopes of a comeback. Throughout the series, Bdd's impeccable performance completely dominated the seemingly invincible Chovy, from laning to team fights, personally sending the top favorite home. He not only led KT to a historic appearance in the World Championship finals, but also won the LCK Player of the Year award for his dominant performance throughout the season. Bdd's 2025 is a story of perseverance and self-transcendence. He tells the world that true strength is not about always standing at the top, but about accumulating strength in the long valleys and finally achieving a stunning comeback on the most dazzling stage.`
        },
        { id: 'deokdam', ign: 'deokdam', name: 'Seo Dae-gil', role: 'ADC', isHidden: true },
        { id: 'peter', ign: 'Peter', name: 'Jeong Yoon-su', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'al',
    name: "AL",
    slug: 'al',
    region: 'LPL',
    logo: '/images/al-logo.png',
    description: 'The fearless challengers who became the pride and heartbreak of the LPL..',
    roster: [
        { id: 'flandre', ign: 'Flandre', name: 'Li Xuan-Jun', role: 'Top', isHidden: true },
        { 
          id: 'tarzan', 
          ign: 'Tarzan', 
          name: 'Lee Seung-yong', 
          role: 'Jungle', 
          image: '/images/tarzan-1-2025.jpg',
          annualSummary: `2025 was a pivotal year for Li Chengyong, a year of ultimate redemption for his career and a year of proving himself at the peak of his reputation. After the controversies of the previous year, he joined the AL team and, far from faltering, quickly became the undisputed soul and core of this young team. In a meta that emphasized jungle-support synergy throughout the year, Tarzan thrived. His top-tier jungle planning, keen timing, and aggressive early-game offense injected unprecedented stability and initiative into AL. His presence revitalized all three lanes of AL, transforming what was once considered a mid-tier team into one of the most disciplined and tactically effective top teams in the LPL. His individual performance was impeccable. His radar-like map control and composure in crucial games were the fundamental guarantees for AL's continued competitiveness in the domestic league, ultimately leading the team to their first LPL championship trophy. He deservedly won the Finals MVP award, earning the respect of everyone.

Turning our attention to the international stage, Tarzan's performance further elevated his leadership value. Although AL, as a newcomer to international competition, failed to defeat a top LCK team in the ultimate BO5 test, the resilience and strength displayed by Tarzan and his team were awe-inspiring. Whether at MSI or the World Championship, facing champion-level opponents like T1 and GEN, AL dragged the games to a decisive final game. In these peak matches, Tarzan never fell behind in jungle tempo; he consistently established an early advantage for his team, engaging in evenly matched battles with the opponent's star junglers. His Xin Zhao, Trundle, and Sejuani, among other champions, repeatedly delivered crucial initiations that sealed victories on the international stage. Although they ultimately lost by a narrow margin, "a glorious defeat" best describes his performance. In 2025, Tarzan not only washed away the shadows of the past but also proved to the world that he remains a top superstar capable of illuminating the entire team and deciding the course of a match. He is no longer the disillusioned figure adrift in the sea of ​​public opinion, but the cornerstone and absolute leader of the AL team.`
        },
        { id: 'shanks', ign: 'Shanks', name: 'Cui Xiao-Jun', role: 'Mid', isHidden: true },
        { id: 'hope', ign: 'Hope', name: 'Wang Jie', role: 'ADC', isHidden: true },
        { id: 'kael', ign: 'Kael', name: 'Kim Jin-hong', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'tes',
    name: 'TES',
    slug: 'tes',
    region: 'LPL',
    logo: '/images/tes-logo.png',
    description: 'A star-powered squad in search of their elusive world-class form.',
    roster: [
        { id: '369', ign: '369', name: 'Bai Jia-Hao', role: 'Top', isHidden: true },
        { id: 'kanavi', ign: 'Kanavi', name: 'Seo Jin-hyeok', role: 'Jungle', isHidden: true },
        { id: 'creme', ign: 'Creme', name: 'Lin Jian', role: 'Mid', isHidden: true },
        { 
        id: 'jackeylove', 
        ign: 'JackeyLove', 
        name: 'Yu Wen-Bo', 
        role: 'ADC', 
        image: '/images/jackeylove.jpg',
        annualSummary: `In 2025, Yu Wenbo's professional career was forever etched in disgrace, becoming the ultimate negative example of "a reputation that doesn't live up to expectations." That year, as captain and core player of the TES team, he delivered a series of astonishing defeats in international competitions, perfectly embodying the essence of a "softie"—excellent in domestic competitions but utterly inept in international ones. The season's tone was set at the beginning of the year with the Global Invitational: his TES, as the LPL's number one seed, was unprecedentedly crushed by two wildcard teams, KC from the European LEC and CFO from the Pacific region, achieving a shocking "feat" of a complete defeat and disgracing the LPL on the international stage.

If the Invitational was merely a warm-up, then the World Championship was the true exhibition of his "softie" nature. TES's performance against LCK teams throughout the World Championship was nothing short of disastrous. They were swept 3-0 by three strong Korean teams—KT, GEN, and T1—in succession, failing to secure a single victory in any match against LCK teams. Their fragility and vulnerability were appalling. Ironically, TES's only win at the World Championship came in an "internal battle" against their regional rivals, BLG. This victory sent BLG to the shameful "top 16" elimination round, while TES continued their relentless slaughter by LCK teams. Whenever he was needed to carry in tough international matches, his once-proud "career-risking flash" was nowhere to be seen, replaced by reckless and impulsive deaths, inexplicable engagements before team fights, and embarrassing moments of completely distorted gameplay under pressure. His laning phase was no longer dominant, and his team fight damage output was far less dazzling than in the domestic league. In 2025, JackeyLove completely shed his "genius AD" aura, revealing himself as a "pseudo-superstar" who couldn't maintain his level in the highest-intensity international competition and consistently underperformed in foreign matches. His performance was the most biting irony of his enormous value and star status, and also became the most glaring weakness of the LPL region on the international stage.`
      },
        { id: 'hang', ign: 'Hang', name: 'Fu Ming-Hang', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'g2',
    name: 'G2',
    slug: 'g2',
    region: 'LEC',
    logo: '/images/g2-logo.webp',
    description: 'The Kings of Europe.',
    roster: [
        { id: 'brokenblade', ign: 'BrokenBlade', name: 'Sergen Çelik', role: 'Top', isHidden: true },
        { id: 'skewmond', ign: 'Skewmond', name: 'Rudy Semaan', role: 'Jungle', isHidden: true },
        { id: 'caps', ign: 'Caps', name: 'Rasmus Winther', role: 'Mid', isHidden: true },
        { id: 'hanssama', ign: 'Hans Sama', name: 'Steven Liv', role: 'ADC', isHidden: true},
        { id: 'labrov', ign: 'Labrov', name: 'Labros Papoutsakis', role: 'Support', isHidden: true},
    ],
  },
  {
    id: 'kc',
    name: 'KC',
    slug: 'kc',
    region: 'LEC',
    logo: '/images/kc-logo.png',
    description: 'A massively popular French organization.',
    roster: [],
    isHidden: true,
  },
  {
    id: 'ig',
    name: 'IG',
    slug: 'ig',
    region: 'LPL',
    logo: '/images/ig-logo.png',
    description: 'Once the first champion of the LPL, now the first team in history to reach the 17th seed.',
    roster: [
      { id: 'theshy', ign: 'TheShy', name: 'Kang Seung-lok', role: 'Top', isHidden: true },
      { id: 'wei', ign: 'Wei', name: 'Yan Yang-Wei', role: 'Jungle', isHidden: true },
      { id: 'rookie', ign: 'Rookie', name: 'Song Eui-jin', role: 'Mid', isHidden: true },
      { id: 'gala', ign: 'Gala', name: 'Chen Wei', role: 'ADC', isHidden: true },
      { id: 'meiko', ign: 'Meiko', name: 'Tian Ye', role: 'Support', isHidden: true },
    ],
  },
  {
    id: 'fnc',
    name: 'FNC',
    slug: 'fnc',
    region: 'LEC',
    logo: '/images/fnc-logo.png',
    description: 'Fnatic',
    roster: [],
    isHidden: true,
  },
  {
    id: 'mkoi',
    name: 'MKOI',
    slug: 'mkoi',
    region: 'LEC',
    logo: '/images/mkoi-logo.png',
    description: 'MAD Lions KOI',
    roster: [],
    isHidden: true,
  },
  {
    id: 'fly',
    name: 'FLY',
    slug: 'fly',
    region: 'LTA',
    logo: '/images/flyquest-logo.svg',
    description: 'FlyQuest',
    roster: [],
    isHidden: true,
  },
  {
    id: 'vks',
    name: 'VKS',
    slug: 'vks',
    region: 'LTA',
    logo: '/images/vks-logo.png',
    description: 'Vikings Esports',
    roster: [],
    isHidden: true,
  },
  {
    id: '100t',
    name: '100T',
    slug: '100t',
    region: 'LTA',
    logo: '/images/100t-logo.svg',
    description: '100 Thieves',
    roster: [],
    isHidden: true,
  },
  {
    id: 'cfo',
    name: 'CFO',
    slug: 'cfo',
    region: 'LCP',
    logo: '/images/cfo-logo.png',
    description: 'CTBC Flying Oyster',
    roster: [],
    isHidden: true,
  },
  {
    id: 'tsw',
    name: 'TSW',
    slug: 'tsw',
    region: 'LCP',
    logo: '/images/tsw-logo.png',
    description: 'Team Secret',
    roster: [],
    isHidden: true,
  },
  {
    id: 'psg',
    name: 'PSG',
    slug: 'psg',
    region: 'LCP',
    logo: '/images/psg-logo.png',
    description: 'PSG Talon',
    roster: [],
    isHidden: true,
  },
];

export const matches: Match[] = [
  {
    id: 'first-stand-final',
    tournamentId: 'first-stand',
    team1Id: 'hle',
    team2Id: 'kc',
    team1Score: 3,
    team2Score: 1,
    startTime: '2025-03-16T08:00:00Z', // 16:00 Beijing
    status: 'completed',
    bo: 5,
  },
  {
    id: 'msi-final',
    tournamentId: 'msi',
    team1Id: 'geng',
    team2Id: 't1',
    team1Score: 3,
    team2Score: 2,
    startTime: '2025-05-19T00:00:00Z', // 08:00 Beijing
    status: 'completed',
    bo: 5,
  },
  {
    id: 'ewc-final',
    tournamentId: 'ewc',
    team1Id: 'geng',
    team2Id: 'al',
    team1Score: 3,
    team2Score: 2,
    startTime: '2025-07-07T11:00:00Z', // 19:00 Beijing
    status: 'completed',
    bo: 5,
  },
  {
    id: 'worlds-final',
    tournamentId: 'worlds',
    team1Id: 't1',
    team2Id: 'kt',
    team1Score: 3,
    team2Score: 2,
    startTime: '2025-11-02T07:00:00Z', // 15:00 Beijing
    status: 'completed',
    bo: 5,
  },
];

export const news: News[] = [
  {
    id: 'n1',
    title: 'LCS 2026 Address',
    summary: 'Commissioner MarkZ discusses the future of the LCS and what to expect in 2026.',
    date: '2026-01-12',
    imageUrl: 'https://am-a.akamaihd.net/image?resize=640:&f=http%3A%2F%2Fstatic.lolesports.com%2Farticles%2FJan2026_LCS_Address_Header.jpg', // Mock URL
    link: '#',
  },
  {
    id: 'n2',
    title: 'Season Start 2026: LoL Esports',
    summary: 'Everything you need to know about the start of the 2026 competitive season.',
    date: '2026-01-08',
    imageUrl: 'https://am-a.akamaihd.net/image?resize=640:&f=http%3A%2F%2Fstatic.lolesports.com%2Farticles%2FSeasonStart2026_Header.jpg', // Mock URL
    link: '#',
  },
  {
    id: 'n3',
    title: 'NACL Updates for 2026',
    summary: 'Changes coming to the North American Challengers League.',
    date: '2025-12-16',
    imageUrl: 'https://am-a.akamaihd.net/image?resize=640:&f=http%3A%2F%2Fstatic.lolesports.com%2Farticles%2FNACL2026_Header.jpg', // Mock URL
    link: '#',
  }
];
