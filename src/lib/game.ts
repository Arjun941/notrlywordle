import type { TileStatus } from "@/types";

export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export async function getWordList(): Promise<string[]> {
  try {
    const response = await fetch("/valid-wordle-words.txt");
    if (!response.ok) {
      throw new Error("Failed to fetch word list");
    }
    const text = await response.text();
    return text
      .split("\n")
      .map((word) => word.trim())
      .filter((word) => word.length === WORD_LENGTH);
  } catch (error) {
    console.error("Could not load word list:", error);
    return []; // Return empty list on error
  }
}

export function getRandomWord(wordList: string[]): string {
  if (wordList.length === 0) return "ERROR";
  const randomIndex = Math.floor(Math.random() * wordList.length);
  return wordList[randomIndex].toUpperCase();
}

export function evaluateGuess(
  guess: string,
  solution: string
): TileStatus[] {
  const splitSolution = solution.split("");
  const splitGuess = guess.split("");

  const solutionCharsTaken = splitSolution.map(() => false);
  const statuses: TileStatus[] = Array(solution.length).fill("absent");

  // First pass for 'correct' letters
  splitGuess.forEach((letter, i) => {
    if (letter === splitSolution[i]) {
      statuses[i] = "correct";
      solutionCharsTaken[i] = true;
    }
  });

  // Second pass for 'present' letters
  splitGuess.forEach((letter, i) => {
    if (statuses[i] === "correct") {
      return;
    }

    const indexOfPresentChar = splitSolution.findIndex(
      (solutionChar, index) =>
        solutionChar === letter && !solutionCharsTaken[index]
    );

    if (indexOfPresentChar > -1) {
      statuses[i] = "present";
      solutionCharsTaken[indexOfPresentChar] = true;
    }
  });

  return statuses;
}
