import React from 'react';

export default function Profile({ profile }) {
  const winRate = profile.gamesPlayed > 0 
    ? Math.round((profile.wins / profile.gamesPlayed) * 100) 
    : 0;

  return (
    <div className="flex flex-col items-center">
      <img 
        src={profile.avatar} 
        alt="Avatar" 
        className="w-32 h-32 rounded-full bg-gray-700 border-4 border-blue-500 mb-4"
      />
      <h2 className="text-3xl font-black mb-6">{profile.name}</h2>
      
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="bg-gray-900 p-4 rounded-xl text-center">
          <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">Games Played</p>
          <p className="text-3xl font-black text-white mt-1">{profile.gamesPlayed}</p>
        </div>
        <div className="bg-gray-900 p-4 rounded-xl text-center">
          <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">Win Rate</p>
          <p className="text-3xl font-black text-blue-400 mt-1">{winRate}%</p>
        </div>
        <div className="bg-gray-900 p-4 rounded-xl text-center">
          <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">Wins</p>
          <p className="text-3xl font-black text-green-400 mt-1">{profile.wins}</p>
        </div>
        <div className="bg-gray-900 p-4 rounded-xl text-center">
          <p className="text-gray-400 text-sm font-bold uppercase tracking-wider">Draws</p>
          <p className="text-3xl font-black text-yellow-400 mt-1">{profile.draws}</p>
        </div>
      </div>
    </div>
  );
}