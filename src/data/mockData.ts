import { Player, Match, Sponsor, Tournament, Team } from '../types';

export const players: Player[] = [
  {
    id: '1',
    name: 'Vijilal',
    image: 'https://github.com/user-attachments/assets/5252f32d-263e-44c4-8e33-8538588857b0',
    role: 'all-rounder',
    team: 'FALCONS STUMPS',
    runs: 125,
    wickets: 0,
    strikeRate: 189.39,
    economy: 0,
    matches: 2,
    average: 125.00,
    catches: 3,
    runOuts: 1,
    stumpings: 0
  },
  {
    id: '2',
    name: 'Shinas',
    image: 'https://github.com/user-attachments/assets/8f4d9034-df77-4138-b02a-447289e42776',
    role: 'batsman',
    team: 'FALCONS BAILS',
    runs: 123,
    wickets: 0,
    strikeRate: 178.26,
    economy: 0,
    matches: 2,
    average: 61.50,
    catches: 2,
    runOuts: 0,
    stumpings: 0
  },
  {
    id: '3',
    name: 'Manu Vt',
    image: 'https://github.com/user-attachments/assets/b4377dc3-ca0d-4ffb-9a42-f10ed79c98e2',
    role: 'all-rounder',
    team: 'FALCONS BAILS',
    runs: 72,
    wickets: 0,
    strikeRate: 107.46,
    economy: 0,
    matches: 2,
    average: 36.00,
    catches: 4,
    runOuts: 1,
    stumpings: 0
  },
  {
    id: '4',
    name: 'Vysakh Vijay',
    image: 'https://github.com/user-attachments/assets/a4654f76-aca9-40b1-b05f-1eec9cf60621',
    role: 'wicket-keeper',
    team: 'FALCONS BAILS',
    runs: 70,
    wickets: 0,
    strikeRate: 92.11,
    economy: 0,
    matches: 2,
    average: 35.00,
    catches: 5,
    runOuts: 2,
    stumpings: 3
  },
  {
    id: '5',
    name: 'Anand Rajeev',
    image: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=400&h=400&fit=crop',
    role: 'all-rounder',
    team: 'FALCONS BAILS',
    runs: 59,
    wickets: 0,
    strikeRate: 134.09,
    economy: 0,
    matches: 2,
    average: 29.50,
    catches: 3,
    runOuts: 1,
    stumpings: 0
  },
  {
    id: '6',
    name: 'Aji Mohan',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
    role: 'batsman',
    team: 'FALCONS STUMPS',
    runs: 59,
    wickets: 0,
    strikeRate: 125.53,
    economy: 0,
    matches: 3,
    average: 19.67,
    catches: 2,
    runOuts: 0,
    stumpings: 0
  },
  {
    id: '7',
    name: 'Manesha',
    image: 'https://github.com/user-attachments/assets/b4377dc3-ca0d-4ffb-9a42-f10ed79c98e2',
    role: 'all-rounder',
    team: 'FALCONS BAILS',
    runs: 45,
    wickets: 12,
    strikeRate: 120.50,
    economy: 6.8,
    matches: 4,
    average: 22.50,
    catches: 6,
    runOuts: 2,
    stumpings: 0
  },
  {
    id: '8',
    name: 'Sreeraj CD',
    image: 'https://github.com/user-attachments/assets/8f4d9034-df77-4138-b02a-447289e42776',
    role: 'bowler',
    team: 'FALCONS BAILS',
    runs: 25,
    wickets: 8,
    strikeRate: 85.00,
    economy: 5.2,
    matches: 3,
    average: 12.50,
    catches: 1,
    runOuts: 0,
    stumpings: 0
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
    tournament: 'KCA D Division League 2024'
  },
  {
    id: '2',
    date: '2024-02-22',
    opponent: 'Eagles United',
    venue: 'Kanjirappally Cricket Ground',
    result: 'lost',
    ourScore: '145/9 (20)',
    opponentScore: '147/5 (19.2)',
    tournament: 'KCC Whiteball Tournament'
  },
  {
    id: '3',
    date: '2024-03-01',
    opponent: 'Thunder Bolts',
    venue: 'Kottayam Stadium',
    result: 'upcoming',
    ourScore: '',
    opponentScore: '',
    tournament: 'Nanma Cup 2024'
  },
  {
    id: '4',
    date: '2024-03-08',
    opponent: 'Storm Riders',
    venue: 'Kanjirappally Cricket Ground',
    result: 'upcoming',
    ourScore: '',
    opponentScore: '',
    tournament: 'KCA D Division League 2024'
  },
  {
    id: '5',
    date: '2024-02-10',
    opponent: 'Tigers CC',
    venue: 'Falcons Home Ground',
    result: 'won',
    ourScore: '178/5 (20)',
    opponentScore: '162/9 (20)',
    tournament: 'Season 2 Tournament'
  },
  {
    id: '6',
    date: '2024-02-05',
    opponent: 'Panthers United',
    venue: 'Central Stadium',
    result: 'won',
    ourScore: '195/4 (20)',
    opponentScore: '189/7 (20)',
    tournament: 'Season 2 Tournament'
  }
];

export const sponsors: Sponsor[] = [
  {
    id: '1',
    name: 'Kanjirappally Sports Club',
    logo: 'https://github.com/user-attachments/assets/7f5c2ebf-f099-41aa-81a7-06eab4271ad7',
    website: ''
  },
  {
    id: '2',
    name: 'Falcons Cricket Academy',
    logo: 'https://github.com/user-attachments/assets/5252f32d-263e-44c4-8e33-8538588857b0',
    website: ''
  },
  {
    id: '3',
    name: 'Kerala Cricket Association',
    logo: 'https://images.pexels.com/photos/210742/pexels-photo-210742.jpeg?auto=compress&cs=tinysrgb&w=400',
    website: ''
  },
  {
    id: '4',
    name: 'Local Business Supporters',
    logo: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=400',
    website: ''
  }
];

export const teams: Team[] = [
  {
    id: '1',
    name: 'FALCONS STUMPS',
    logo: '🦅',
    matches: 5,
    wins: 4,
    losses: 1,
    draws: 0,
    nrr: 1.25,
    points: 8
  },
  {
    id: '2',
    name: 'FALCONS BAILS',
    logo: '🦅',
    matches: 5,
    wins: 3,
    losses: 2,
    draws: 0,
    nrr: 0.78,
    points: 6
  },
  {
    id: '3',
    name: 'LIONS CC',
    logo: '🦁',
    matches: 4,
    wins: 3,
    losses: 1,
    draws: 0,
    nrr: 0.95,
    points: 6
  },
  {
    id: '4',
    name: 'THUNDER BOLTS',
    logo: '⚡',
    matches: 4,
    wins: 2,
    losses: 2,
    draws: 0,
    nrr: 0.12,
    points: 4
  },
  {
    id: '5',
    name: 'EAGLES UNITED',
    logo: '🦅',
    matches: 4,
    wins: 1,
    losses: 3,
    draws: 0,
    nrr: -0.56,
    points: 2
  },
  {
    id: '6',
    name: 'STORM RIDERS',
    logo: '🌪️',
    matches: 4,
    wins: 1,
    losses: 3,
    draws: 0,
    nrr: -1.12,
    points: 2
  }
];

export const tournament: Tournament = {
  id: '1',
  name: 'Falcons Internal League - Season 2',
  status: 'ongoing',
  teams,
  format: 'T20 League',
  rules: [
    'Each team plays every other team twice',
    'Win = 2 points, Loss = 0 points',
    'Top 2 teams qualify for finals',
    'Net Run Rate (NRR) used for tie-breaking',
    'All players must be registered Falcons members',
    'Powerplay: 6 overs with field restrictions',
    'Maximum 4 overs per bowler'
  ]
};