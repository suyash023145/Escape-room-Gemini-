
import React, { useState } from 'react';
import { Puzzle } from '../types';

interface PuzzleModalProps {
  puzzle: Puzzle;
  onSolve: (puzzleId: string, answer: string) => void;
  onClose: () => void;
}

const PuzzleModal: React.FC<PuzzleModalProps> = ({ puzzle, onSolve, onClose }) => {
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSolve(puzzle.id, answer);
    setAnswer('');
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in" onClick={onClose}>
      <div className="bg-slate-800 rounded-lg shadow-2xl p-8 border border-cyan-500 w-full max-w-lg mx-4" onClick={e => e.stopPropagation()}>
        <h2 className="text-2xl font-bold text-cyan-400 mb-4 capitalize">{puzzle.type} Challenge</h2>
        <p className="text-slate-300 mb-6 text-lg whitespace-pre-wrap">{puzzle.prompt}</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full bg-slate-700 p-3 rounded-md border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none mb-4"
            placeholder="Enter your answer..."
            autoFocus
          />
          <div className="flex justify-end space-x-4">
            <button type="button" onClick={onClose} className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded transition-colors">
              Cancel
            </button>
            <button type="submit" className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-6 rounded transition-colors">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PuzzleModal;
