
import React from 'react';
import { Player, GameMode } from '../types';

interface PlayerDisplayProps {
  players: Player[];
  currentPlayerIndex: number;
  gameMode: GameMode;
}

const PlayerDisplay: React.FC<PlayerDisplayProps> = ({ players, currentPlayerIndex, gameMode }) => {
  return (
    <div className="bg-slate-800/80 p-4 rounded-lg border border-slate-700">
      <h3 className="font-bold text-lg text-cyan-400 mb-2">Players</h3>
      <ul className="space-y-2">
        {players.map((player, index) => (
          <li
            key={player.id}
            className={`flex justify-between items-center p-2 rounded transition-all ${
              index === currentPlayerIndex ? 'bg-cyan-500/30' : ''
            }`}
          >
            <span className={`font-semibold ${index === currentPlayerIndex ? 'text-cyan-300' : 'text-slate-300'}`}>
              {player.name}
            </span>
            {gameMode === GameMode.Competitive && (
              <span className="text-sm font-mono bg-slate-700 px-2 py-1 rounded">
                {player.score} pts
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlayerDisplay;
