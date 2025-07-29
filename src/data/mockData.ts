import { Player, Match, Sponsor, Tournament, Team } from '../types';

export const players: Player[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    image: 'https://images.pexels.com/photos/1484168/pexels-photo-1484168.jpeg?auto=compress&cs=tinysrgb&w=400',
    role: 'batsman',
    runs: 1247,
    wickets: 0,
    strikeRate: 142.5,
    economy: 0,
    matches: 24,
    average: 52.0
  },
  {
    id: '2',
    name: 'Mohammed Hassan',
    image: 'https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=400',
    role: 'bowler',
    runs: 89,
    wickets: 31,
    strikeRate: 98.0,
    economy: 6.2,
    matches: 24,
    average: 8.9
  },
  {
    id: '3',
    name: 'Arjun Patel',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
    role: 'all-rounder',
    runs: 856,
    wickets: 18,
    strikeRate: 135.2,
    economy: 7.1,
    matches: 24,
    average: 35.7
  },
  {
    id: '4',
    name: 'Vikram Singh',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    role: 'batsman',
    runs: 1089,
    wickets: 2,
    strikeRate: 128.7,
    economy: 8.5,
    matches: 22,
    average: 49.5
  },
  {
    id: '5',
    name: 'Suresh Raina',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
    role: 'bowler',
    runs: 45,
    wickets: 28,
    strikeRate: 89.0,
    economy: 5.8,
    matches: 23,
    average: 2.3
  }
];

export const matches: Match[] = [
  {
    id: '1',
    date: '2024-02-15',
    opponent: 'Lions CC',
    venue: 'Falcons Home Ground',
    result: 'won',
    ourScore: '189/6 (20)',
    opponentScore: '156/8 (20)',
    tournament: 'City League 2024'
  },
  {
    id: '2',
    date: '2024-02-22',
    opponent: 'Eagles United',
    venue: 'Central Stadium',
    result: 'lost',
    ourScore: '145/9 (20)',
    opponentScore: '147/5 (19.2)',
    tournament: 'City League 2024'
  },
  {
    id: '3',
    date: '2024-03-01',
    opponent: 'Thunder Bolts',
    venue: 'Falcons Home Ground',
    result: 'upcoming',
    ourScore: '',
    opponentScore: '',
    tournament: 'City League 2024'
  },
  {
    id: '4',
    date: '2024-03-08',
    opponent: 'Storm Riders',
    venue: 'North Ground',
    result: 'upcoming',
    ourScore: '',
    opponentScore: '',
    tournament: 'City League 2024'
  }
];

export const sponsors: Sponsor[] = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    logo: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=400',
    website: 'https://techcorp.com'
  },
  {
    id: '2',
    name: 'Sports Arena',
    logo: 'https://images.pexels.com/photos/209728/pexels-photo-209728.jpeg?auto=compress&cs=tinysrgb&w=400',
    website: 'https://sportsarena.com'
  },
  {
    id: '3',
    name: 'City Bank',
    logo: 'https://images.pexels.com/photos/210742/pexels-photo-210742.jpeg?auto=compress&cs=tinysrgb&w=400',
    website: 'https://citybank.com'
  },
  {
    id: '4',
    name: 'Energy Drinks Co',
    logo: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400',
    website: 'https://energydrinks.com'
  }
];

export const teams: Team[] = [
  {
    id: '1',
    name: 'Falcons CC',
    logo: '🦅',
    matches: 8,
    wins: 6,
    losses: 2,
    draws: 0,
    nrr: 1.45,
    points: 12
  },
  {
    id: '2',
    name: 'Lions CC',
    logo: '🦁',
    matches: 8,
    wins: 5,
    losses: 3,
    draws: 0,
    nrr: 0.78,
    points: 10
  },
  {
    id: '3',
    name: 'Eagles United',
    logo: '🦅',
    matches: 8,
    wins: 4,
    losses: 4,
    draws: 0,
    nrr: -0.23,
    points: 8
  },
  {
    id: '4',
    name: 'Thunder Bolts',
    logo: '⚡',
    matches: 7,
    wins: 3,
    losses: 4,
    draws: 0,
    nrr: -0.56,
    points: 6
  },
  {
    id: '5',
    name: 'Storm Riders',
    logo: '🌪️',
    matches: 7,
    wins: 2,
    losses: 5,
    draws: 0,
    nrr: -1.12,
    points: 4
  }
];

export const tournament: Tournament = {
  id: '1',
  name: 'City League 2024',
  status: 'ongoing',
  teams,
  format: 'T20 Round Robin',
  rules: [
    'Each team plays every other team twice',
    'Win = 2 points, No Result = 1 point, Loss = 0 points',
    'Top 4 teams qualify for playoffs',
    'Net Run Rate (NRR) used for tie-breaking',
    'Maximum 4 overseas players per team'
  ]
};