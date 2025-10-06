
import React from 'react';
import { GameObject } from '../types';
import { LockIcon, CheckIcon } from './icons';

interface InteractiveObjectProps {
  gameObject: GameObject;
  puzzleSolved: boolean;
  onClick: (gameObject: GameObject) => void;
  className: string;
}

const InteractiveObject: React.FC<InteractiveObjectProps> = ({ gameObject, puzzleSolved, onClick, className }) => {
  const baseClasses = 'absolute p-4 rounded-lg shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-110 hover:shadow-cyan-500/50 flex flex-col items-center justify-center text-center backdrop-blur-sm';
  const solvedClasses = 'border-2 border-green-500 opacity-60 cursor-not-allowed';
  const unsolvedClasses = 'border-2 hover:border-cyan-300';

  return (
    <div
      style={{ top: gameObject.position.top, left: gameObject.position.left }}
      className={`${baseClasses} ${className} ${puzzleSolved ? solvedClasses : unsolvedClasses}`}
      onClick={() => !puzzleSolved && onClick(gameObject)}
    >
        {puzzleSolved ? <CheckIcon /> : <LockIcon />}
        <span className="mt-1 text-sm font-semibold">{gameObject.description}</span>
    </div>
  );
};

export default InteractiveObject;
