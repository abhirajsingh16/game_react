import React, { useState, useCallback, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import Game from './components/Game';
import Profile from './components/Profile';

const INITIAL_PROFILE = {
  name: "Player One",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=TicTac",
  gamesPlayed: 0,
  wins: 0,
  draws: 0,
};

export default function App() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com';
    script.async = true;
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  const [activeTab, setActiveTab] = useState('game'); 
  const [profile, setProfile] = useLocalStorage('userProfile', INITIAL_PROFILE);

  const handleGameOver = useCallback((result) => {
    setProfile(prev => ({
      ...prev,
      gamesPlayed: prev.gamesPlayed + 1,
      wins: result === 'win' ? prev.wins + 1 : prev.wins,
      draws: result === 'draw' ? prev.draws + 1 : prev.draws,
    }));
  }, [setProfile]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans p-6 flex flex-col pt-12">
      <nav className="max-w-md w-full mx-auto flex justify-center space-x-2 mb-8 bg-white p-2 rounded-xl shadow-sm border border-gray-200">
        <button 
          onClick={() => setActiveTab('game')}
          className={`px-6 py-2 rounded-lg font-bold transition-all duration-200 w-1/2 ${activeTab === 'game' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
        >
          Play
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className={`px-6 py-2 rounded-lg font-bold transition-all duration-200 w-1/2 ${activeTab === 'profile' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
        >
          Profile
        </button>
      </nav>

      <main className="max-w-md w-full mx-auto bg-white rounded-2xl p-6 shadow-xl border border-gray-100">
        {activeTab === 'game' ? (
          <Game onGameOver={handleGameOver} />
        ) : (
          <Profile profile={profile} />
        )}
      </main>
    </div>
  );
}