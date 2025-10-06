
import { GoogleGenAI, Type } from '@google/genai';
// FIX: Imported the 'Puzzle' type to resolve reference errors.
import { Theme, GameSetupData, Puzzle } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const positionPresets = [
    { top: '15%', left: '10%' },
    { top: '30%', left: '75%' },
    { top: '70%', left: '55%' },
    { top: '80%', left: '20%' },
    { top: '45%', left: '40%' },
];

export const generateGameSetup = async (theme: Theme, playerCount: number): Promise<GameSetupData> => {
  const themeDescription = theme.replace(/_/g, ' ').toLowerCase();
  const prompt = `
    Generate a setup for a single-screen multiplayer escape room game with a '${themeDescription}' theme for ${playerCount} players.
    Provide a short, one-paragraph introductory story.
    Also, create a list of exactly 5 interactive objects in the room, each with a short description and a reward. The reward should be a piece of a clue for the final puzzle, like a word or a number.
    Finally, create a final escape puzzle description and its solution. The solution should be a single word or short phrase that can be derived by combining the rewards from the 5 objects.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          story: { type: Type.STRING, description: 'A short introductory story for the escape room.' },
          objects: {
            type: Type.ARRAY,
            description: 'List of interactive objects in the room.',
            items: {
              type: Type.OBJECT,
              properties: {
                description: { type: Type.STRING, description: 'A short description of the object, e.g., "a locked steel cabinet".' },
                reward: { type: Type.STRING, description: 'A piece of the final clue, e.g., "OPEN" or "3-4-5".' },
              },
            },
          },
          finalPuzzle: {
            type: Type.OBJECT,
            properties: {
              description: { type: Type.STRING, description: 'The description of the final puzzle.' },
              solution: { type: Type.STRING, description: 'The final solution to escape the room.' },
            },
          },
        },
      },
    },
  });

  const data = JSON.parse(response.text);

  // Add random positions to the objects
  const objectsWithPositions = data.objects.map((obj: any, index: number) => ({
      ...obj,
      position: positionPresets[index % positionPresets.length]
  }));

  return { ...data, objects: objectsWithPositions };
};

export const generatePuzzle = async (theme: Theme, difficulty: 'easy' | 'medium' | 'hard', objectDescription: string): Promise<Pick<Puzzle, 'type' | 'prompt' | 'solution'>> => {
  const themeDescription = theme.replace(/_/g, ' ').toLowerCase();
  const prompt = `
    Create a puzzle for an escape room game with a '${themeDescription}' theme. The puzzle is found by interacting with '${objectDescription}'.
    The difficulty is '${difficulty}'. The puzzle must be one of these types: a riddle, a simple cipher (like Caesar or Atbash), or a logic puzzle.
    Provide the puzzle text/description and a single-word or short-phrase solution.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: 'The type of puzzle (riddle, cipher, or logic).' },
          prompt: { type: Type.STRING, description: 'The text or description of the puzzle.' },
          solution: { type: Type.STRING, description: 'The single-word or short-phrase solution to the puzzle.' },
        },
      },
    },
  });

  return JSON.parse(response.text) as Pick<Puzzle, 'type' | 'prompt' | 'solution'>;
};
