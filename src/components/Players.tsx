import React, { useState } from 'react';
import { Trophy, Award, BarChart3, X, Target, Star } from 'lucide-react';
import { players } from '../data/mockData';
import { Player } from '../types';

const Players: React.FC = () => {
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [activeTab, setActiveTab] = useState<'batting' | 'bowling' | 'fielding' | 'mvp'>('batting');

  const getFilteredPlayers = () => {
    switch (activeTab) {
      case 'batting':
        return players
          .filter(p => p.role === 'batsman' || p.role === 'all-rounder' || p.role === 'wicket-keeper')
          .sort((a, b) => b.runs - a.runs);
      case 'bowling':
        return players
          .filter(p => p.role === 'bowler' || p.role === 'all-rounder')
          .sort((a, b) => b.wickets - a.wickets);
      case 'fielding':
        // Assuming we have catches or fielding stats in Player type
        return players
          .filter(p => p.role === 'all-rounder' || p.role === 'batsman' || p.role === 'bowler' || p.role === 'wicket-keeper')
          .sort((a, b) => (b.catches || 0) - (a.catches || 0));
      case 'mvp':
        // Calculate MVP points: runs + (wickets * 20) + (catches * 10)
        return players
          .map(player => ({
            ...player,
            mvpPoints: player.runs + (player.wickets * 20) + ((player.catches || 0) * 10)
          }))
          .sort((a, b) => b.mvpPoints - a.mvpPoints);
      default:
        return players;
    }
  };

  const getLeaderTitle = () => {
    switch (activeTab) {
      case 'batting': return 'Top Run Scorers';
      case 'bowling': return 'Top Wicket Takers';
      case 'fielding': return 'Fielding Leaders';
      case 'mvp': return 'Most Valuable Players';
      default: return 'Player Rankings';
    }
  };

  const getLeaderIcon = () => {
    switch (activeTab) {
      case 'batting': return <Trophy className="h-6 w-6 text-orange-500" />;
      case 'bowling': return <Award className="h-6 w-6 text-purple-500" />;
      case 'fielding': return <Target className="h-6 w-6 text-green-500" />;
      case 'mvp': return <Star className="h-6 w-6 text-yellow-500" />;
      default: return <Trophy className="h-6 w-6 text-[#f4a261]" />;
    }
  };

const PlayerModal = ({ player, onClose }: { player: Player; onClose: () => void }) => (
  <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
    <div className="bg-gradient-to-b from-[#1a2332] to-[#0d1b2a] rounded-2xl max-w-md w-full overflow-y-auto">
      <div className="p-8">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        {/* PRO Badge - Top Center */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 rounded-full">
            <Star className="h-4 w-4 text-white mr-2" />
            <span className="text-white font-bold text-sm">PRO</span>
          </div>
        </div>

        {/* Player Profile Content */}
        <div className="text-center">
          {/* Player Image */}
          <div className="relative mx-auto mb-6 w-32 h-32">
            <img 
              src={player.image || 'https://images.unsplash.com/photo-1569910463242-d7e3d4d4b8b7?w=400&h=400&fit=crop'} 
              alt={player.name}
              className="w-full h-full rounded-full object-cover border-4 border-[#f4a261]"
            />
            {/* PRO Badge on Image */}
            <div className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              PRO
            </div>
          </div>

          {/* Player Name - Large and Bold */}
          <h2 className="text-3xl font-bold text-white mb-2">{player.name.toUpperCase()}</h2>
          
          {/* Location */}
          <p className="text-gray-300 mb-4">
            <span className="text-[#f4a261]">(Kanjirappally)</span>
          </p>
          
          {/* Role and Style */}
          <p className="text-gray-300 mb-8 text-sm">
            {player.role === 'wicket-keeper' ? 'Wicket-keeper batter' : 
             player.role === 'batsman' ? 'Top-order batter' :
             player.role === 'bowler' ? 'Bowling all-rounder' :
             'All-rounder'}, 
            {player.role === 'wicket-keeper' ? ' RHB, Right-arm Leg Break' :
             player.role === 'batsman' ? ' RHB' :
             player.role === 'bowler' ? ' Right-arm Leg Break' :
             ' RHB, Right-arm Medium'}
          </p>

          {/* Stats Grid - 3 Columns - EXACTLY LIKE IMAGE */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{player.matches}</div>
              <div className="text-sm text-gray-400 mt-1">MATCHES</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{player.runs}</div>
              <div className="text-sm text-gray-400 mt-1">RUNS</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{player.wickets}</div>
              <div className="text-sm text-gray-400 mt-1">WICKETS</div>
            </div>
          </div>

          {/* FULL STATS Button */}
          <button className="w-full bg-gradient-to-r from-[#f4a261] to-orange-500 text-white font-bold py-3 px-6 rounded-full hover:opacity-90 transition-opacity mb-8">
            FULL STATS
          </button>

          {/* CURRENT FORM Section - ONLY THIS SECTION AS PER IMAGE */}
          <div className="bg-[#0d1b2a] rounded-xl p-6">
            <h3 className="text-lg font-semibold text-white mb-4 text-center">CURRENT FORM</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Batting', value: '7.8', color: 'text-green-400' },
                { label: 'Bowling', value: '8.2', color: 'text-blue-400' },
                { label: 'Fielding', value: '9.0', color: 'text-yellow-400' },
                { label: 'Fitness', value: '8.5', color: 'text-purple-400' }
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className={`text-xl font-bold ${item.color}`}>{item.value}</div>
                  <div className="text-sm text-gray-400 mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* That's it - No other sections after CURRENT FORM */}
        </div>
      </div>
    </div>
  </div>
);
  const filteredPlayers = getFilteredPlayers();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Leaderboard & Player Stats</h1>
          <p className="text-xl text-gray-300">Celebrating our cricket champions</p>
        </div>

        {/* Tab Navigation - Updated to match image */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#1a2332] rounded-full p-1 flex flex-wrap justify-center">
            {[
              { key: 'batting', label: 'Bat', icon: <Trophy className="h-4 w-4 mr-2" /> },
              { key: 'bowling', label: 'Bowl', icon: <Award className="h-4 w-4 mr-2" /> },
              { key: 'fielding', label: 'Field', icon: <Target className="h-4 w-4 mr-2" /> },
              { key: 'mvp', label: 'MVP', icon: <Star className="h-4 w-4 mr-2" /> }
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`px-6 py-2 rounded-full transition-all duration-200 m-1 flex items-center ${
                  activeTab === key
                    ? 'bg-[#f4a261] text-[#0d1b2a] font-semibold'
                    : 'text-white hover:text-[#f4a261]'
                }`}
              >
                {icon}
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
            {filteredPlayers.map((player, index) => (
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
                    src={player.image || 'https://via.placeholder.com/64'} 
                    alt={player.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#f4a261]/30"
                  />

                  {/* Player Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white">{player.name}</h3>
                    <p className="text-[#f4a261] capitalize">{player.team || player.role}</p>
                  </div>

                  {/* Stats - Matching the image format */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                    {activeTab === 'batting' && (
                      <>
                        <div>
                          <div className="text-sm text-gray-400">Inn: {player.matches}</div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.runs}</div>
                          <div className="text-xs text-gray-400">Runs</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">Avg</div>
                          <div className="text-lg font-bold text-[#f4a261]">
                            {player.average?.toFixed(2) || (player.runs > 0 ? (player.runs / player.matches).toFixed(2) : '0.00')}
                          </div>
                          <div className="text-xs text-gray-400">Average</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-400">SR</div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.strikeRate.toFixed(2)}</div>
                          <div className="text-xs text-gray-400">Strike Rate</div>
                        </div>
                      </>
                    )}
                    {activeTab === 'bowling' && (
                      <>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.wickets}</div>
                          <div className="text-xs text-gray-400">Wickets</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">
                            {player.economy ? player.economy.toFixed(2) : (player.wickets > 0 ? ((player.runs / player.wickets) / 6).toFixed(2) : '0.00')}
                          </div>
                          <div className="text-xs text-gray-400">Economy</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">
                            {player.wickets > 0 ? (player.runs / player.wickets).toFixed(2) : 'N/A'}
                          </div>
                          <div className="text-xs text-gray-400">Avg</div>
                        </div>
                      </>
                    )}
                    {activeTab === 'fielding' && (
                      <>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.catches || 0}</div>
                          <div className="text-xs text-gray-400">Catches</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.runOuts || 0}</div>
                          <div className="text-xs text-gray-400">Run Outs</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.stumpings || 0}</div>
                          <div className="text-xs text-gray-400">Stumpings</div>
                        </div>
                      </>
                    )}
                    {activeTab === 'mvp' && (
                      <>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.runs}</div>
                          <div className="text-xs text-gray-400">Runs</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.wickets}</div>
                          <div className="text-xs text-gray-400">Wickets</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#f4a261]">{player.catches || 0}</div>
                          <div className="text-xs text-gray-400">Catches</div>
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