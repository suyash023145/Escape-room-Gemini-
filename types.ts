
export enum GameState {
  Setup = 'SETUP',
  Playing = 'PLAYING',
  GameOver = 'GAME_OVER',
}

export enum GameMode {
  Cooperative = 'COOPERATIVE',
  Competitive = 'COMPETITIVE',
}

export enum Theme {
  Lab = 'MYSTERIOUS_LAB',
  HauntedHouse = 'HAUNTED_MANSION',
  Prison = 'HIGH_SECURITY_PRISON',
}

export interface Player {
  id: number;
  name: string;
  score: number;
}

export interface Puzzle {
  id: string;
  type: 'riddle' | 'cipher' | 'logic';
  prompt: string;
  solution: string;
  solved: boolean;
  reward: string;
}

export interface GameObject {
  id: string;
  description: string;
  puzzleId: string;
  position: { top: string; left: string };
}

export interface GameSetupData {
  story: string;
  objects: Array<{
    description: string;
    reward: string;
    position: { top: string; left: string };
  }>;
  finalPuzzle: {
    description: string;
    solution: string;
  };
}
