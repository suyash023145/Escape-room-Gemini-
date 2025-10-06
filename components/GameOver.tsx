
import React from 'react';
import { Player, GameMode } from '../types';

interface GameOverProps {
  players: Player[];
  gameMode: GameMode;
  isWin: boolean;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ players, gameMode, isWin, onRestart }) => {
  const sortedPlayers = gameMode === GameMode.Competitive ? [...players].sort((a, b) => b.score - a.score) : players;

  return (
    <div className="bg-slate-800 p-8 rounded-lg shadow-2xl max-w-2xl mx-auto text-center animate-fade-in">
      <h1 className={`text-5xl font-bold mb-4 ${isWin ? 'text-green-400' : 'text-red-500'}`}>
        {isWin ? 'Escape Successful!' : 'Time Ran Out!'}
      </h1>
      <p className="text-slate-300 text-lg mb-8">
        {isWin ? 'You solved the mystery and escaped the room!' : 'The room has claimed another victim. Better luck next time.'}
      </p>

      {gameMode === GameMode.Competitive && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Final Scores</h2>
          <ul className="space-y-2 text-left max-w-sm mx-auto">
            {sortedPlayers.map((player, index) => (
              <li key={player.id} className="flex justify-between items-center bg-slate-700 p-3 rounded-md">
                <span className="font-bold text-lg">
                  {index + 1}. {player.name}
                </span>
                <span className="font-mono text-cyan-300">{player.score} pts</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onRestart}
        className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xl py-3 px-8 rounded-lg shadow-lg transition-transform transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOver;
