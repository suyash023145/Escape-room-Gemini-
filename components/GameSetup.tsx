
import React, { useState } from 'react';
import { GameMode, Theme } from '../types';
import { LoadingIcon } from './icons';

interface GameSetupProps {
  onStart: (playerNames: string[], mode: GameMode, theme: Theme) => void;
  isLoading: boolean;
  error: string | null;
}

const GameSetup: React.FC<GameSetupProps> = ({ onStart, isLoading, error }) => {
  const [playerCount, setPlayerCount] = useState(2);
  const [playerNames, setPlayerNames] = useState<string[]>(['Player 1', 'Player 2']);
  const [gameMode, setGameMode] = useState<GameMode>(GameMode.Cooperative);
  const [theme, setTheme] = useState<Theme>(Theme.Lab);

  const handlePlayerCountChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const count = parseInt(e.target.value, 10);
    setPlayerCount(count);
    setPlayerNames(Array.from({ length: count }, (_, i) => playerNames[i] || `Player ${i + 1}`));
  };

  const handlePlayerNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleStartClick = () => {
    if (playerNames.some(name => name.trim() === '')) {
      alert('Please enter a name for each player.');
      return;
    }
    onStart(playerNames, gameMode, theme);
  };

  return (
    <div className="bg-slate-800 p-8 rounded-lg shadow-2xl max-w-2xl mx-auto animate-fade-in">
      <h1 className="text-4xl font-bold text-cyan-400 mb-6 text-center">Gemini Escape Room</h1>
      <div className="space-y-6">
        <div>
          <label className="block text-lg font-semibold text-slate-300 mb-2">Number of Players</label>
          <select value={playerCount} onChange={handlePlayerCountChange} className="w-full bg-slate-700 p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none">
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
          </select>
        </div>
        <div>
          <label className="block text-lg font-semibold text-slate-300 mb-2">Player Names</label>
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: playerCount }).map((_, index) => (
              <input
                key={index}
                type="text"
                value={playerNames[index]}
                onChange={(e) => handlePlayerNameChange(index, e.target.value)}
                className="w-full bg-slate-700 p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                placeholder={`Player ${index + 1} Name`}
              />
            ))}
          </div>
        </div>
        <div>
          <label className="block text-lg font-semibold text-slate-300 mb-2">Game Mode</label>
          <div className="flex space-x-4">
            <button onClick={() => setGameMode(GameMode.Cooperative)} className={`flex-1 p-3 rounded-md transition-all ${gameMode === GameMode.Cooperative ? 'bg-cyan-600 text-white font-bold' : 'bg-slate-700 hover:bg-slate-600'}`}>Cooperative</button>
            <button onClick={() => setGameMode(GameMode.Competitive)} className={`flex-1 p-3 rounded-md transition-all ${gameMode === GameMode.Competitive ? 'bg-cyan-600 text-white font-bold' : 'bg-slate-700 hover:bg-slate-600'}`}>Competitive</button>
          </div>
        </div>
        <div>
          <label className="block text-lg font-semibold text-slate-300 mb-2">Theme</label>
          <select value={theme} onChange={(e) => setTheme(e.target.value as Theme)} className="w-full bg-slate-700 p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none">
            <option value={Theme.Lab}>Mysterious Lab</option>
            <option value={Theme.HauntedHouse}>Haunted Mansion</option>
            <option value={Theme.Prison}>High-Security Prison</option>
          </select>
        </div>
        {error && <p className="text-red-400 text-center bg-red-900/50 p-3 rounded-md">{error}</p>}
        <button onClick={handleStartClick} disabled={isLoading} className="w-full bg-green-600 hover:bg-green-500 text-white font-bold text-xl p-4 rounded-lg shadow-lg transition-transform transform hover:scale-105 disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center justify-center">
          {isLoading ? <><LoadingIcon /> Generating Room...</> : 'Start Game'}
        </button>
      </div>
    </div>
  );
};

export default GameSetup;
