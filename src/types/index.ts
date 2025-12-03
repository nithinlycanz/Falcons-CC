export interface Player {
  id: string;
  name: string;
  role: 'batsman' | 'bowler' | 'all-rounder' | 'wicket-keeper';
  team?: string;
  image: string;
  runs: number;
  wickets: number;
  matches: number;
  strikeRate: number;
  average?: number;
  economy?: number;
  // Add fielding stats
  catches?: number;
  runOuts?: number;
  stumpings?: number;
  // For MVP calculation
  mvpPoints?: number;
}

export interface Match {
  id: string;
  date: string;
  opponent: string;
  venue: string;
  result: 'won' | 'lost' | 'draw' | 'upcoming';
  ourScore: string;
  opponentScore: string;
  tournament: string;
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  matches: number;
  wins: number;
  losses: number;
  draws: number;
  nrr: number;
  points: number;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  website: string;
}

export interface Tournament {
  id: string;
  name: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  teams: Team[];
  format: string;
  rules: string[];
}