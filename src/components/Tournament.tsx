import React, { useState } from 'react';
import { Trophy, Target, Users, Calendar, ArrowUp, ArrowDown } from 'lucide-react';
import { tournament, teams } from '../data/mockData';

const Tournament: React.FC = () => {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof typeof teams[0];
    direction: 'asc' | 'desc';
  }>({ key: 'points', direction: 'desc' });

  const sortedTeams = [...teams].sort((a, b) => {
    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];
    
    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const handleSort = (key: keyof typeof teams[0]) => {
    let direction: 'asc' | 'desc' = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  const SortButton = ({ column, children }: { column: keyof typeof teams[0]; children: React.ReactNode }) => (
    <button
      onClick={() => handleSort(column)}
      className="flex items-center space-x-1 text-left font-semibold text-gray-300 hover:text-[#f4a261] transition-colors"
    >
      <span>{children}</span>
      {sortConfig.key === column && (
        sortConfig.direction === 'desc' ? 
        <ArrowDown className="h-4 w-4" /> : 
        <ArrowUp className="h-4 w-4" />
      )}
    </button>
  );

  const getPositionColor = (index: number) => {
    if (index === 0) return 'bg-yellow-500 text-black'; // 1st place
    if (index === 1) return 'bg-gray-400 text-black'; // 2nd place
    if (index === 2) return 'bg-orange-600 text-white'; // 3rd place
    if (index < 4) return 'bg-green-500/20 text-green-400 border border-green-500/30'; // Playoff spots
    return 'bg-gray-600/20 text-gray-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Tournament Table</h1>
          <p className="text-xl text-gray-300">Current standings and championship race</p>
        </div>

        {/* Tournament Info */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#1a2332] rounded-2xl p-6 border border-[#f4a261]/20">
            <div className="flex items-center mb-4">
              <Trophy className="h-8 w-8 text-[#f4a261] mr-3" />
              <h3 className="text-xl font-semibold text-white">Tournament</h3>
            </div>
            <p className="text-[#f4a261] font-bold text-lg">{tournament.name}</p>
            <p className="text-gray-300 mt-2">{tournament.format}</p>
            <div className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${
              tournament.status === 'ongoing' ? 'bg-green-500/20 text-green-400' :
              tournament.status === 'upcoming' ? 'bg-blue-500/20 text-blue-400' :
              'bg-gray-500/20 text-gray-400'
            }`}>
              {tournament.status.charAt(0).toUpperCase() + tournament.status.slice(1)}
            </div>
          </div>

          <div className="bg-[#1a2332] rounded-2xl p-6 border border-[#f4a261]/20">
            <div className="flex items-center mb-4">
              <Users className="h-8 w-8 text-[#f4a261] mr-3" />
              <h3 className="text-xl font-semibold text-white">Teams</h3>
            </div>
            <p className="text-[#f4a261] font-bold text-2xl">{teams.length}</p>
            <p className="text-gray-300 mt-2">Competing teams</p>
          </div>

          <div className="bg-[#1a2332] rounded-2xl p-6 border border-[#f4a261]/20">
            <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-[#f4a261] mr-3" />
              <h3 className="text-xl font-semibold text-white">Playoff Spots</h3>
            </div>
            <p className="text-[#f4a261] font-bold text-2xl">4</p>
            <p className="text-gray-300 mt-2">Top teams qualify</p>
          </div>
        </div>

        {/* Points Table */}
        <div className="bg-[#1a2332] rounded-2xl overflow-hidden border border-[#f4a261]/20">
          <div className="p-6 border-b border-[#f4a261]/20">
            <h2 className="text-2xl font-bold text-white flex items-center">
              <Trophy className="h-6 w-6 text-[#f4a261] mr-3" />
              Points Table
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#0d1b2a]">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <span className="font-semibold text-gray-300">Pos</span>
                  </th>
                  <th className="px-6 py-4 text-left">
                    <SortButton column="name">Team</SortButton>
                  </th>
                  <th className="px-6 py-4 text-center">
                    <SortButton column="matches">Mat</SortButton>
                  </th>
                  <th className="px-6 py-4 text-center">
                    <SortButton column="wins">Won</SortButton>
                  </th>
                  <th className="px-6 py-4 text-center">
                    <SortButton column="losses">Lost</SortButton>
                  </th>
                  <th className="px-6 py-4 text-center">
                    <SortButton column="draws">Draw</SortButton>
                  </th>
                  <th className="px-6 py-4 text-center">
                    <SortButton column="nrr">NRR</SortButton>
                  </th>
                  <th className="px-6 py-4 text-center">
                    <SortButton column="points">Pts</SortButton>
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedTeams.map((team, index) => (
                  <tr 
                    key={team.id}
                    className={`border-b border-[#f4a261]/10 hover:bg-[#0d1b2a]/50 transition-colors ${
                      team.name === 'Falcons CC' ? 'bg-[#f4a261]/10' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${getPositionColor(index)}`}>
                        {index + 1}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{team.logo}</span>
                        <span className={`font-semibold ${team.name === 'Falcons CC' ? 'text-[#f4a261]' : 'text-white'}`}>
                          {team.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-white font-medium">{team.matches}</td>
                    <td className="px-6 py-4 text-center text-green-400 font-medium">{team.wins}</td>
                    <td className="px-6 py-4 text-center text-red-400 font-medium">{team.losses}</td>
                    <td className="px-6 py-4 text-center text-yellow-400 font-medium">{team.draws}</td>
                    <td className="px-6 py-4 text-center text-[#f4a261] font-medium">
                      {team.nrr > 0 ? '+' : ''}{team.nrr.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-[#f4a261] font-bold text-lg">{team.points}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tournament Rules */}
        <div className="mt-12 bg-[#1a2332] rounded-2xl p-6 border border-[#f4a261]/20">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Calendar className="h-6 w-6 text-[#f4a261] mr-3" />
            Tournament Format & Rules
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold text-[#f4a261] mb-3">Competition Format</h4>
              <p className="text-gray-300 mb-4">{tournament.format}</p>
              <div className="bg-[#0d1b2a] rounded-lg p-4">
                <h5 className="text-white font-medium mb-2">Qualification</h5>
                <p className="text-gray-400 text-sm">Top 4 teams qualify for playoff stage</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-[#f4a261] mb-3">Tournament Rules</h4>
              <ul className="space-y-2">
                {tournament.rules.map((rule, index) => (
                  <li key={index} className="text-gray-300 text-sm flex items-start">
                    <span className="text-[#f4a261] mr-2 mt-1">•</span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tournament;