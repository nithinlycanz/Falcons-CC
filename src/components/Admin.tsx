import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, Shield, UserCheck, Plus, Edit, Trash2, Upload, Save } from 'lucide-react';
import { players, matches, sponsors } from '../data/mockData';
import { Player, Match, Sponsor } from '../types';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'players' | 'matches' | 'sponsors' | 'stats'>('players');
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [showPlayerModal, setShowPlayerModal] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === 'admin' && loginData.password === 'falcons123') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials! Use admin/falcons123');
    }
  };

  const LoginForm = () => (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-gray-900 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-[#1a2332] rounded-2xl p-8 border border-[#f4a261]/20">
          <div className="text-center mb-8">
            <Shield className="h-16 w-16 text-[#f4a261] mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
            <p className="text-gray-300">Access the club management dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  className="w-full pl-10 pr-12 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#f4a261] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#f4a261] text-[#0d1b2a] py-3 rounded-lg font-semibold hover:bg-[#f4a261]/90 transition-colors"
            >
              Login to Dashboard
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">Demo credentials:</p>
            <p className="text-sm text-[#f4a261]">admin / falcons123</p>
          </div>
        </div>
      </div>
    </div>
  );

  const PlayerModal = () => (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a2332] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white">
              {editingPlayer?.id ? 'Edit Player' : 'Add New Player'}
            </h2>
            <button 
              onClick={() => {
                setShowPlayerModal(false);
                setEditingPlayer(null);
              }}
              className="text-gray-400 hover:text-white transition-colors"
            >
              ✕
            </button>
          </div>

          <form className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Player Name</label>
                <input
                  type="text"
                  defaultValue={editingPlayer?.name || ''}
                  className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
                  placeholder="Enter player name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                <select 
                  defaultValue={editingPlayer?.role || 'batsman'}
                  className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white focus:outline-none focus:border-[#f4a261] transition-colors"
                >
                  <option value="batsman">Batsman</option>
                  <option value="bowler">Bowler</option>
                  <option value="all-rounder">All-Rounder</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Player Image</label>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#f4a261] file:text-[#0d1b2a] hover:file:bg-[#f4a261]/90"
                  />
                </div>
                <Upload className="h-6 w-6 text-[#f4a261]" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Runs Scored</label>
                <input
                  type="number"
                  defaultValue={editingPlayer?.runs || 0}
                  className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Wickets Taken</label>
                <input
                  type="number"
                  defaultValue={editingPlayer?.wickets || 0}
                  className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Strike Rate</label>
                <input
                  type="number"
                  step="0.1"
                  defaultValue={editingPlayer?.strikeRate || 0}
                  className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Economy Rate</label>
                <input
                  type="number"
                  step="0.1"
                  defaultValue={editingPlayer?.economy || 0}
                  className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Matches Played</label>
              <input
                type="number"
                defaultValue={editingPlayer?.matches || 0}
                className="w-full px-4 py-3 bg-[#0d1b2a] border border-[#f4a261]/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-[#f4a261] transition-colors"
              />
            </div>

            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => {
                  // Save logic would go here
                  setShowPlayerModal(false);
                  setEditingPlayer(null);
                }}
                className="flex-1 bg-[#f4a261] text-[#0d1b2a] py-3 rounded-lg font-semibold hover:bg-[#f4a261]/90 transition-colors flex items-center justify-center"
              >
                <Save className="h-5 w-5 mr-2" />
                Save Player
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowPlayerModal(false);
                  setEditingPlayer(null);
                }}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return <LoginForm />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0d1b2a] to-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <UserCheck className="h-8 w-8 text-[#f4a261] mr-3" />
            <h1 className="text-4xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <p className="text-xl text-gray-300">Manage your cricket club data</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#1a2332] rounded-full p-1 flex flex-wrap justify-center">
            {[
              { key: 'players', label: 'Players' },
              { key: 'matches', label: 'Matches' },
              { key: 'sponsors', label: 'Sponsors' },
              { key: 'stats', label: 'Statistics' }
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

        {/* Content Area */}
        <div className="bg-[#1a2332] rounded-2xl p-6 border border-[#f4a261]/20">
          {activeTab === 'players' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Player Management</h2>
                <button
                  onClick={() => setShowPlayerModal(true)}
                  className="bg-[#f4a261] text-[#0d1b2a] px-4 py-2 rounded-lg font-semibold hover:bg-[#f4a261]/90 transition-colors flex items-center"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Add Player
                </button>
              </div>

              <div className="grid gap-4">
                {players.map((player) => (
                  <div key={player.id} className="bg-[#0d1b2a] rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={player.image} 
                        alt={player.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="text-white font-semibold">{player.name}</h3>
                        <p className="text-[#f4a261] capitalize">{player.role}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setEditingPlayer(player);
                          setShowPlayerModal(true);
                        }}
                        className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'matches' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Match Management</h2>
                <button className="bg-[#f4a261] text-[#0d1b2a] px-4 py-2 rounded-lg font-semibold hover:bg-[#f4a261]/90 transition-colors flex items-center">
                  <Plus className="h-5 w-5 mr-2" />
                  Add Match
                </button>
              </div>

              <div className="space-y-4">
                {matches.map((match) => (
                  <div key={match.id} className="bg-[#0d1b2a] rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-white font-semibold">vs {match.opponent}</h3>
                        <p className="text-gray-400">{match.date} • {match.venue}</p>
                        <p className="text-[#f4a261]">{match.tournament}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sponsors' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Sponsor Management</h2>
                <button className="bg-[#f4a261] text-[#0d1b2a] px-4 py-2 rounded-lg font-semibold hover:bg-[#f4a261]/90 transition-colors flex items-center">
                  <Plus className="h-5 w-5 mr-2" />
                  Add Sponsor
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {sponsors.map((sponsor) => (
                  <div key={sponsor.id} className="bg-[#0d1b2a] rounded-xl p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <img 
                          src={sponsor.logo} 
                          alt={sponsor.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="text-white font-semibold">{sponsor.name}</h3>
                          <p className="text-gray-400 text-sm">{sponsor.website}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Statistics Overview</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#0d1b2a] rounded-xl p-4 text-center">
                  <h3 className="text-[#f4a261] font-bold text-2xl">{players.length}</h3>
                  <p className="text-gray-300">Total Players</p>
                </div>
                <div className="bg-[#0d1b2a] rounded-xl p-4 text-center">
                  <h3 className="text-[#f4a261] font-bold text-2xl">{matches.length}</h3>
                  <p className="text-gray-300">Total Matches</p>
                </div>
                <div className="bg-[#0d1b2a] rounded-xl p-4 text-center">
                  <h3 className="text-[#f4a261] font-bold text-2xl">{sponsors.length}</h3>
                  <p className="text-gray-300">Active Sponsors</p>
                </div>
                <div className="bg-[#0d1b2a] rounded-xl p-4 text-center">
                  <h3 className="text-[#f4a261] font-bold text-2xl">12</h3>
                  <p className="text-gray-300">Championship Points</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Logout Button */}
        <div className="text-center mt-8">
          <button
            onClick={() => setIsLoggedIn(false)}
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Player Modal */}
        {showPlayerModal && <PlayerModal />}
      </div>
    </div>
  );
};

export default Admin;