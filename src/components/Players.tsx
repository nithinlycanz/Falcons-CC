import React, { useState } from 'react';
import { Trophy, Award, TrendingUp, BarChart3, X } from 'lucide-react';
import { players } from '../data/mockData';
import { Player } from '../types';

const Players: React.FC = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [activeTab, setActiveTab] = useState<'batting' | 'bowling' | 'all-rounder'>('batting');

  const getFilteredPlayers = () => {
    switch (activeTab) {
      case 'batting':
        return players
          .filter(p => p.role === 'batsman' || p.role === 'all-rounder')
          .sort((a, b) => b.runs - a.runs);
      case 'bowling':
        return players
          .filter(p => p.role === 'bowler' || p.role === 'all-rounder')
          .sort((a, b) => b.wickets - a.wickets);
      case 'all-rounder':
        return players
          .filter(p => p.role === 'all-rounder')
          .sort((a, b) => (b.runs + b.wickets * 20) - (a.runs + a.wickets * 20));
      default:
        return players;
    }
  };

  const getLeaderTitle = () => {
    switch (activeTab) {
      case 'batting': return 'Orange Cap - Top Run Scorers';
      case 'bowling': return 'Purple Cap - Top Wicket Takers';
      case 'all-rounder': return 'All-Rounder Rankings';
      default: return 'Player Rankings';
    }
  };

  const getLeaderIcon = () => {
    switch (activeTab) {
      case 'batting': return <Trophy className="h-6 w-6 text-orange-500" />;
      case 'bowling': return <Award className="h-6 w-6 text-purple-500" />;
      case 'all-rounder': return <TrendingUp className="h-6 w-6 text-blue-500" />;
      default: return <Trophy className="h-6 w-6 text-[#f4a261]" />;
    }
  };

  const PlayerModal = ({ player, onClose }: { player: Player; onClose: () => void }) => (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a2332] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-4">
              <img 
                src={player.image} 
                alt={player.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-[#f4a261]"
              />
              <div>
                <h2 className="text-2xl font-bold text-white">{player.name}</h2>
                <p className="text-[#f4a261] capitalize font-medium">{player.role}</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Batting Stats */}
            <div className="bg-[#0d1b2a] rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Trophy className="h-5 w-5 text-orange-500 mr-2" />
                Batting Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Runs Scored</span>
                  <span className="text-[#f4a261] font-bold">{player.runs}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Strike Rate</span>
                  <span className="text-[#f4a261] font-bold">{player.strikeRate.toFixed(1)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Average</span>
                  <span className="text-[#f4a261] font-bold">{player.average?.toFixed(1) || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Matches</span>
                  <span className="text-[#f4a261] font-bold">{player.matches}</span>
                </div>
              </div>
            </div>

            {/* Bowling Stats */}
            <div className="bg-[#0d1b2a] rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Award className="h-5 w-5 text-purple-500 mr-2" />
                Bowling Stats
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Wickets</span>
                  <span className="text-[#f4a261] font-bold">{player.wickets}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Economy Rate</span>
                  <span className="text-[#f4a261] font-bold">{player.economy ? player.economy.toFixed(1) : 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Bowling Average</span>
                  <span className="text-[#f4a261] font-bold">
                    {player.wickets > 0 ? (player.runs / player.wickets).toFixed(1) : 'N/A'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Matches</span>
                  <span className="text-[#f4a261] font-bold">{player.matches}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Chart Placeholder */}
          <div className="mt-6 bg-[#0d1b2a] rounded-xl p-4">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 text-blue-500 mr-2" />
              Season Performance
            </h3>
            <div className="h-32 bg-gradient-to-r from-[#f4a261]/20 to-blue-500/20 rounded-lg flex items-center justify-center">
              <p className="text-gray-400">Performance chart coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Player Rankings & Stats</h1>
          <p className="text-xl text-gray-300">Celebrating our cricket champions</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#1a2332] rounded-full p-1 flex flex-wrap justify-center">
            {[
              { key: 'batting', label: 'Orange Cap' },
              { key: 'bowling', label: 'Purple Cap' },
              { key: 'all-rounder', label: 'All-Rounders' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`px-6 py-2 rounded-full transition-all duration-200 m-1 ${
                  activeTab === key
                    ? 'bg-[#f4a261] text-[#0d1b2a] font-semibold'
                    : 'text-white hover:text-[#f4a261]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="bg-[#1a2332] rounded-2xl p-6 border border-[#f4a261]/20">
          <div className="flex items-center justify-center mb-6">
            {getLeaderIcon()}
            <h2 className="text-2xl font-bold text-white ml-3">{getLeaderTitle()}</h2>
          </div>

          <div className="grid gap-4">
            {getFilteredPlayers().map((player, index) => (
              <div 
                key={player.id}
                onClick={() => setSelectedPlayer(player)}
                className="bg-[#0d1b2a] rounded-xl p-4 hover:bg-[#162436] transition-all duration-200 cursor-pointer border border-transparent hover:border-[#f4a261]/30"
              >
                <div className="flex items-center space-x-4">
                  {/* Rank */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    index === 0 ? 'bg-yellow-500 text-black' :
                    index === 1 ? 'bg-gray-400 text-black' :
                    index === 2 ? 'bg-orange-600 text-white' :
                    'bg-[#f4a261]/20 text-[#f4a261]'
                  }`}>
                    {index + 1}
                  </div>

                  {/* Player Image */}
                  <img 
                    src={player.image} 
                    alt={player.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#f4a261]/30"
                  />

                  {/* Player Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white">{player.name}</h3>
                    <p className="text-[#f4a261] capitalize">{player.role}</p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    {activeTab === 'batting' && (
                      <>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.runs}</div>
                          <div className="text-sm text-gray-400">Runs</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.strikeRate.toFixed(1)}</div>
                          <div className="text-sm text-gray-400">Strike Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.average?.toFixed(1) || 'N/A'}</div>
                          <div className="text-sm text-gray-400">Average</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.matches}</div>
                          <div className="text-sm text-gray-400">Matches</div>
                        </div>
                      </>
                    )}
                    {activeTab === 'bowling' && (
                      <>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.wickets}</div>
                          <div className="text-sm text-gray-400">Wickets</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.economy ? player.economy.toFixed(1) : 'N/A'}</div>
                          <div className="text-sm text-gray-400">Economy</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">
                            {player.wickets > 0 ? (player.runs / player.wickets).toFixed(1) : 'N/A'}
                          </div>
                          <div className="text-sm text-gray-400">Average</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.matches}</div>
                          <div className="text-sm text-gray-400">Matches</div>
                        </div>
                      </>
                    )}
                    {activeTab === 'all-rounder' && (
                      <>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.runs}</div>
                          <div className="text-sm text-gray-400">Runs</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.wickets}</div>
                          <div className="text-sm text-gray-400">Wickets</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.strikeRate.toFixed(1)}</div>
                          <div className="text-sm text-gray-400">Strike Rate</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold text-[#f4a261]">{player.matches}</div>
                          <div className="text-sm text-gray-400">Matches</div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Player Detail Modal */}
        {selectedPlayer && (
          <PlayerModal 
            player={selectedPlayer} 
            onClose={() => setSelectedPlayer(null)} 
          />
        )}
      </div>
    </div>
  );
};

export default Players;