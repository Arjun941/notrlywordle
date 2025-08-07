
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { GameBoard } from "@/components/game-board";
import { GameOverDialog } from "@/components/game-over-dialog";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { RotateCw, Loader, Lightbulb } from "lucide-react";
import type { TileStatus } from "@/types";
import {
  getWordList,
  getRandomWord,
  evaluateGuess,
  WORD_LENGTH,
  MAX_GUESSES,
} from "@/lib/game";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

type GameStatus = "playing" | "win" | "loss";

export default function PlayPage() {
  const [wordList, setWordList] = useState<string[]>([]);
  const [solution, setSolution] = useState<string>("");
  const [guesses, setGuesses] = useState<{ word: string; feedback: TileStatus[] }[]>([]);
  const [currentGuess, setCurrentGuess] = useState<string>("");
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [isRevealing, setIsRevealing] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);

  const { user, loading: authLoading } = useAuth();
  const router = useRouter();

  const startNewGame = useCallback((words: string[]) => {
    setSolution(getRandomWord(words));
    setGuesses([]);
    setCurrentGuess("");
    setGameStatus("playing");
    setIsRevealing(false);
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    const initGame = async () => {
      setIsLoading(true);
      const words = await getWordList();
      if (words.length > 0) {
        setWordList(words);
        startNewGame(words);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not load the game's word list. Please refresh.",
        });
      }
      setIsLoading(false);
    };
    if (user) {
      initGame();
    }
  }, [startNewGame, toast, user]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (gameStatus !== "playing") return;
    const value = e.target.value.toUpperCase().replace(/[^A-Z]/g, "");
    if (value.length <= WORD_LENGTH) {
      setCurrentGuess(value);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentGuess.length !== WORD_LENGTH) {
      return toast({ title: "Not enough letters", variant: "destructive" });
    }
    if (!wordList.includes(currentGuess.toLowerCase())) {
      return toast({ title: "Not in word list", variant: "destructive" });
    }
    if (guesses.length >= MAX_GUESSES || gameStatus !== "playing") {
      return;
    }

    const feedback = evaluateGuess(currentGuess, solution);
    const newGuesses = [...guesses, { word: currentGuess, feedback }];

    const isWin = currentGuess === solution;
    const isLoss = newGuesses.length === MAX_GUESSES && !isWin;
    
    setIsRevealing(true);
    setGuesses(newGuesses);
    setCurrentGuess("");

    const revealDuration = WORD_LENGTH * 300 + 300;

    setTimeout(() => {
      setIsRevealing(false);
      if (isWin) {
        setGameStatus("win");
      } else if (isLoss) {
        setGameStatus("loss");
      }
    }, revealDuration);
  };

  if (authLoading || isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <>
      <div
        className="flex flex-col items-center justify-center min-h-screen p-4 pt-20 bg-background"
        onClick={() => inputRef.current?.focus()}
      >
        <main className="flex-grow flex flex-col justify-center w-full">
          <form onSubmit={handleFormSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={currentGuess}
              onChange={handleInputChange}
              maxLength={WORD_LENGTH}
              className="absolute opacity-0 w-0 h-0 pointer-events-none"
              aria-label="Enter your guess"
              autoFocus
              disabled={gameStatus !== 'playing' || isRevealing}
            />
            <GameBoard
              guesses={guesses}
              currentGuess={currentGuess}
              isRevealingRowIndex={isRevealing ? guesses.length - 1 : null}
            />
          </form>
        </main>

        <footer className="py-4 flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => startNewGame(wordList)}
            aria-label="Start new game"
          >
            <RotateCw className="mr-2 h-4 w-4" />
            New Game
          </Button>
          <Button
            variant="outline"
            // onClick={getHint}
            aria-label="Get a hint"
          >
            <Lightbulb className="mr-2 h-4 w-4" />
            Hint
          </Button>
        </footer>
      </div>
      <GameOverDialog
        isOpen={gameStatus === "win" || gameStatus === "loss"}
        status={gameStatus === "win" ? "win" : "loss"}
        solution={solution}
        onNewGame={() => startNewGame(wordList)}
      />
    </>
  );
}
