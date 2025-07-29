export interface Player {
  id: string;
  name: string;
  image: string;
  role: 'batsman' | 'bowler' | 'all-rounder';
  runs: number;
  wickets: number;
  strikeRate: number;
  economy: number;
  matches: number;
  average?: number;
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