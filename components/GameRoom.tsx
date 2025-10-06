
import React from 'react';
import { Player, GameMode, Theme, GameObject, Puzzle } from '../types';
import PlayerDisplay from './PlayerDisplay';
import TimerDisplay from './TimerDisplay';
import InteractiveObject from './InteractiveObject';

interface GameRoomProps {
  players: Player[];
  currentPlayerIndex: number;
  gameMode: GameMode;
  theme: Theme;
  story: string;
  gameObjects: GameObject[];
  puzzles: Puzzle[];
  onObjectClick: (gameObject: GameObject) => void;
  inventory: string[];
  gameLog: string[];
  duration: number;
  onTimeUp: () => void;
}

const themeStyles: Record<Theme, { bg: string, object: string }> = {
  [Theme.Lab]: { bg: 'bg-[url(https://picsum.photos/seed/lab/1200/800)]', object: 'bg-cyan-900/70 border-cyan-400' },
  [Theme.HauntedHouse]: { bg: 'bg-[url(https://picsum.photos/seed/haunted/1200/800)]', object: 'bg-purple-900/70 border-purple-400' },
  [Theme.Prison]: { bg: 'bg-[url(https://picsum.photos/seed/prison/1200/800)]', object: 'bg-slate-700/70 border-slate-400' },
};


const GameRoom: React.FC<GameRoomProps> = ({
  players, currentPlayerIndex, gameMode, theme, story, gameObjects, puzzles, onObjectClick, inventory, gameLog, duration, onTimeUp
}) => {
  const currentTheme = themeStyles[theme];

  return (
    <div className="w-full h-[80vh] flex flex-col space-y-4">
      <div className="flex justify-between items-start gap-4">
        <PlayerDisplay players={players} currentPlayerIndex={currentPlayerIndex} gameMode={gameMode} />
        <TimerDisplay duration={duration} onTimeUp={onTimeUp} />
      </div>

      <div className={`relative w-full h-full rounded-lg shadow-2xl border-2 border-slate-700 ${currentTheme.bg} bg-cover bg-center`}>
        {gameObjects.map(obj => (
          <InteractiveObject
            key={obj.id}
            gameObject={obj}
            puzzleSolved={puzzles.find(p => p.id === obj.puzzleId)?.solved || false}
            onClick={onObjectClick}
            className={currentTheme.object}
          />
        ))}
         <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 backdrop-blur-sm">
            <p className="text-center text-sm text-slate-300 italic">{story}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/80 p-4 rounded-lg border border-slate-700">
          <h3 className="font-bold text-lg text-cyan-400 mb-2">Inventory</h3>
          <ul className="list-disc list-inside text-slate-300">
            {inventory.length > 0 ? inventory.map((item, i) => <li key={i}>{item}</li>) : <li>Empty</li>}
          </ul>
        </div>
        <div className="bg-slate-800/80 p-4 rounded-lg border border-slate-700">
          <h3 className="font-bold text-lg text-cyan-400 mb-2">Game Log</h3>
          <ul className="text-slate-400 text-sm space-y-1">
            {gameLog.map((entry, i) => <li key={i} className="truncate">{entry}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GameRoom;
