
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Player, GameMode, Theme, Puzzle, GameObject, GameSetupData } from './types';
import { generateGameSetup, generatePuzzle } from './services/geminiService';
import GameSetup from './components/GameSetup';
import GameRoom from './components/GameRoom';
import GameOver from './components/GameOver';
import { GAME_DURATION_SECONDS } from './constants';
import PuzzleModal from './components/PuzzleModal';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Setup);
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameMode, setGameMode] = useState<GameMode>(GameMode.Cooperative);
  const [theme, setTheme] = useState<Theme>(Theme.Lab);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  
  const [story, setStory] = useState('');
  const [gameObjects, setGameObjects] = useState<GameObject[]>([]);
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);
  const [finalPuzzle, setFinalPuzzle] = useState<Puzzle | null>(null);

  const [inventory, setInventory] = useState<string[]>([]);
  const [gameLog, setGameLog] = useState<string[]>([]);
  const [activePuzzle, setActivePuzzle] = useState<Puzzle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isWin, setIsWin] = useState(false);

  const handleTimeUp = useCallback(() => {
    setGameState(GameState.GameOver);
    setIsWin(false);
  }, []);

  const resetGame = () => {
    setGameState(GameState.Setup);
    setPlayers([]);
    setGameMode(GameMode.Cooperative);
    setTheme(Theme.Lab);
    setCurrentPlayerIndex(0);
    setStory('');
    setGameObjects([]);
    setPuzzles([]);
    setFinalPuzzle(null);
    setInventory([]);
    setGameLog([]);
    setActivePuzzle(null);
    setIsLoading(false);
    setError(null);
    setIsWin(false);
  };

  const addToLog = (message: string) => {
    setGameLog(prev => [message, ...prev.slice(0, 4)]);
  };

  const nextTurn = () => {
    setCurrentPlayerIndex(prev => (prev + 1) % players.length);
  };

  const handleStartGame = async (playerNames: string[], mode: GameMode, selectedTheme: Theme) => {
    setIsLoading(true);
    setError(null);
    try {
      const setupData: GameSetupData = await generateGameSetup(selectedTheme, playerNames.length);
      
      const initialPlayers = playerNames.map((name, index) => ({ id: index, name, score: 0 }));
      setPlayers(initialPlayers);
      setGameMode(mode);
      setTheme(selectedTheme);
      setStory(setupData.story);
      
      const generatedPuzzles: Puzzle[] = await Promise.all(
        setupData.objects.map(async (obj, index) => {
          const difficulty = index < 2 ? 'easy' : 'medium';
          const puzzleData = await generatePuzzle(selectedTheme, difficulty, obj.description);
          return {
            id: `puzzle-${index}`,
            ...puzzleData,
            solved: false,
            reward: obj.reward
          };
        })
      );
      
      setPuzzles(generatedPuzzles);
      
      const initialGameObjects = setupData.objects.map((obj, index) => ({
        id: `obj-${index}`,
        description: obj.description,
        position: obj.position,
        puzzleId: `puzzle-${index}`
      }));
      setGameObjects(initialGameObjects);

      setFinalPuzzle({
        id: 'final-puzzle',
        prompt: setupData.finalPuzzle.description,
        solution: setupData.finalPuzzle.solution,
        type: 'logic',
        solved: false,
        reward: 'escape'
      });

      addToLog(`The escape attempt has begun!`);
      setGameState(GameState.Playing);

    } catch (e) {
      console.error(e);
      setError('Failed to generate the escape room. The AI might be busy. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleObjectClick = (gameObject: GameObject) => {
    const puzzle = puzzles.find(p => p.id === gameObject.puzzleId);
    if (puzzle && !puzzle.solved) {
      setActivePuzzle(puzzle);
    } else {
      addToLog(`${gameObject.description} is empty.`);
    }
  };

  const handlePuzzleSolve = (puzzleId: string, answer: string) => {
    const puzzle = puzzles.find(p => p.id === puzzleId) || (finalPuzzle?.id === puzzleId ? finalPuzzle : null);
    if (!puzzle) return;

    const currentPlayer = players[currentPlayerIndex];

    if (answer.toLowerCase().trim() === puzzle.solution.toLowerCase().trim()) {
      addToLog(`Success! ${currentPlayer.name} solved the puzzle.`);
      
      if (puzzle.id === 'final-puzzle') {
        setIsWin(true);
        setGameState(GameState.GameOver);
        return;
      }

      const updatedPuzzles = puzzles.map(p => p.id === puzzleId ? { ...p, solved: true } : p);
      setPuzzles(updatedPuzzles);
      
      setInventory(prev => [...prev, puzzle.reward]);
      addToLog(`${currentPlayer.name} found: ${puzzle.reward}`);

      if (gameMode === GameMode.Competitive) {
        const updatedPlayers = players.map(p => p.id === currentPlayer.id ? { ...p, score: p.score + 100 } : p);
        setPlayers(updatedPlayers);
      }

      setActivePuzzle(null);
      nextTurn();
    } else {
      addToLog(`Incorrect solution from ${currentPlayer.name}.`);
      if (gameMode === GameMode.Competitive) {
         const updatedPlayers = players.map(p => p.id === currentPlayer.id ? { ...p, score: p.score - 10 } : p);
        setPlayers(updatedPlayers);
      }
      setActivePuzzle(null);
      nextTurn();
    }
  };

  useEffect(() => {
    if (puzzles.length > 0 && puzzles.every(p => p.solved)) {
      addToLog("All puzzles solved! The final lock is revealed.");
      setActivePuzzle(finalPuzzle);
    }
  }, [puzzles, finalPuzzle]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.Setup:
        return <GameSetup onStart={handleStartGame} isLoading={isLoading} error={error} />;
      case GameState.Playing:
        return (
          <GameRoom
            players={players}
            currentPlayerIndex={currentPlayerIndex}
            gameMode={gameMode}
            theme={theme}
            story={story}
            gameObjects={gameObjects}
            puzzles={puzzles}
            onObjectClick={handleObjectClick}
            inventory={inventory}
            gameLog={gameLog}
            duration={GAME_DURATION_SECONDS}
            onTimeUp={handleTimeUp}
          />
        );
      case GameState.GameOver:
        return <GameOver players={players} gameMode={gameMode} isWin={isWin} onRestart={resetGame} />;
      default:
        return <div>Something went wrong.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-7xl mx-auto">
        {renderContent()}
        {activePuzzle && (
          <PuzzleModal
            puzzle={activePuzzle}
            onSolve={handlePuzzleSolve}
            onClose={() => setActivePuzzle(null)}
          />
        )}
      </div>
    </div>
  );
};

export default App;
