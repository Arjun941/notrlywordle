"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "./ui/button";
import { RotateCw } from "lucide-react";

interface GameOverDialogProps {
  isOpen: boolean;
  status: "win" | "loss";
  solution: string;
  onNewGame: () => void;
}

export function GameOverDialog({
  isOpen,
  status,
  solution,
  onNewGame,
}: GameOverDialogProps) {
  return (
    <AlertDialog open={isOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center text-3xl font-bold font-headline">
            {status === "win" ? "Congratulations!" : "Nice Try!"}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center text-lg">
            {status === "win"
              ? "You guessed the word correctly!"
              : `The correct word was:`}
            <span className="font-bold text-foreground block text-2xl tracking-widest mt-2 font-code">
              {solution}
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button onClick={onNewGame} className="w-full" size="lg">
            <RotateCw className="mr-2 h-4 w-4" />
            New Game
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
