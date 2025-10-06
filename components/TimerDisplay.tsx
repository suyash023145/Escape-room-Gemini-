
import React from 'react';
import { useGameTimer } from '../hooks/useGameTimer';

interface TimerDisplayProps {
  duration: number;
  onTimeUp: () => void;
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ duration, onTimeUp }) => {
  const timeLeft = useGameTimer(duration, onTimeUp);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const timeColor = timeLeft < 60 ? 'text-red-500' : 'text-green-400';

  return (
    <div className="bg-slate-800/80 p-4 rounded-lg border border-slate-700 text-center">
      <h3 className="font-bold text-lg text-cyan-400 mb-1">Time Left</h3>
      <div className={`text-4xl font-bold font-mono ${timeColor}`}>
        {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
      </div>
    </div>
  );
};

export default TimerDisplay;
