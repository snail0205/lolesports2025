export interface Tournament {
  id: string;
  name: string;
  slug: string;
  description: string;
  startDate: string;
  endDate: string;
  image: string;
  region?: string;
  location?: string;
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  region: string;
  logo: string;
  description: string;
  roster: Player[];
  isHidden?: boolean;
  trophyImage?: string;
}

export interface Player {
  id: string;
  ign: string;
  name: string;
  role: 'Top' | 'Jungle' | 'Mid' | 'ADC' | 'Support' | 'Coach';
  image?: string;
  bio?: string;
  signatureChampions?: string[];
  isHidden?: boolean;
  annualSummary?: string;
}

export interface Region {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string;
}

export interface Match {
  id: string;
  tournamentId: string;
  team1Id: string;
  team2Id: string;
  team1Score?: number;
  team2Score?: number;
  startTime: string; // ISO string
  status: 'scheduled' | 'live' | 'completed';
  bo: number; // Best of
}

export interface News {
  id: string;
  title: string;
  summary: string;
  date: string;
  imageUrl: string;
  link: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string; // HTML or Markdown content
  date: string;
  author: string;
  image: string;
  category?: string;
  readTime?: string;
  relatedMatches?: string[];
  tags?: string[];
}
