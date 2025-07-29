import React, { useState } from 'react';
import { Calendar, MapPin, Trophy, Target, Filter } from 'lucide-react';
import { matches } from '../data/mockData';
import { Match } from '../types';

const Matches: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed'>('all');

  const filteredMatches = matches.filter(match => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return match.result === 'upcoming';
    if (filter === 'completed') return match.result !== 'upcoming';
    return true;
  });

  const getResultColor = (result: string) => {
    switch (result) {
      case 'won': return 'text-green-400';
      case 'lost': return 'text-red-400';
      case 'draw': return 'text-yellow-400';
      default: return 'text-gray-400';
    }
  };

  const getResultBadge = (result: string) => {
    switch (result) {
      case 'won': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'lost': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'draw': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Matches & Events</h1>
          <p className="text-xl text-gray-300">Track our journey through the season</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#1a2332] rounded-full p-1 flex space-x-1">
            {[
              { key: 'all', label: 'All Matches' },
              { key: 'upcoming', label: 'Upcoming' },
              { key: 'completed', label: 'Completed' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`px-6 py-2 rounded-full transition-all duration-200 ${
                  filter === key
                    ? 'bg-[#f4a261] text-[#0d1b2a] font-semibold'
                    : 'text-white hover:text-[#f4a261]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Matches Grid */}
        <div className="grid gap-6">
          {filteredMatches.map((match) => (
            <div 
              key={match.id}
              className="bg-[#1a2332] rounded-2xl p-6 border border-[#f4a261]/20 hover:border-[#f4a261]/50 transition-all duration-300 hover:transform hover:scale-[1.02]"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                {/* Match Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getResultBadge(match.result)}`}>
                      {match.result === 'upcoming' ? 'Upcoming' : match.result.toUpperCase()}
                    </div>
                    <span className="text-[#f4a261] font-medium">{match.tournament}</span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center text-white">
                      <Calendar className="h-5 w-5 text-[#f4a261] mr-2" />
                      <span>{new Date(match.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>
                    <div className="flex items-center text-white">
                      <MapPin className="h-5 w-5 text-[#f4a261] mr-2" />
                      <span>{match.venue}</span>
                    </div>
                  </div>
                </div>

                {/* Match Details */}
                <div className="flex-shrink-0">
                  <div className="bg-[#0d1b2a] rounded-xl p-4 min-w-[300px]">
                    <div className="text-center mb-3">
                      <h3 className="text-lg font-semibold text-white">
                        Falcons CC vs {match.opponent}
                      </h3>
                    </div>

                    {match.result === 'upcoming' ? (
                      <div className="text-center">
                        <div className="text-[#f4a261] font-medium">Match starts soon</div>
                        <div className="text-gray-400 text-sm mt-1">Stay tuned for live updates</div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-white font-medium">Falcons CC</span>
                          <span className="text-[#f4a261] font-bold">{match.ourScore}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-white font-medium">{match.opponent}</span>
                          <span className="text-[#f4a261] font-bold">{match.opponentScore}</span>
                        </div>
                        <div className={`text-center mt-3 font-semibold ${getResultColor(match.result)}`}>
                          {match.result === 'won' ? '🎉 Victory!' : match.result === 'lost' ? '😔 Defeated' : '🤝 Draw'}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMatches.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No matches found</h3>
            <p className="text-gray-500">Try adjusting your filter selection</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Matches;