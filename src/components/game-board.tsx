
import { Tile } from "./tile";
import type { TileStatus } from "@/types";
import { MAX_GUESSES, WORD_LENGTH } from "@/lib/game";

interface GameBoardProps {
  guesses: { word: string; feedback: TileStatus[] }[];
  currentGuess: string;
  isRevealingRowIndex: number | null;
}

export function GameBoard({
  guesses,
  currentGuess,
  isRevealingRowIndex,
}: GameBoardProps) {
  const rows = Array.from({ length: MAX_GUESSES });

  return (
    <div className="grid grid-rows-6 gap-1.5 w-full max-w-xs mx-auto">
      {rows.map((_, rowIndex) => {
        const guessData = guesses[rowIndex];
        const isCurrentTypingRow = rowIndex === guesses.length;
        const isRevealing = isRevealingRowIndex === rowIndex;

        return (
          <div key={rowIndex} className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: WORD_LENGTH }).map((_, colIndex) => {
              const letter = guessData
                ? guessData.word[colIndex]
                : isCurrentTypingRow
                ? currentGuess[colIndex]
                : undefined;

              const status = guessData
                ? guessData.feedback[colIndex]
                : isCurrentTypingRow && currentGuess[colIndex]
                ? "typing"
                : "empty";

              return (
                <Tile
                  key={colIndex}
                  letter={letter}
                  status={status}
                  isRevealing={isRevealing}
                  revealDelay={colIndex * 300}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
