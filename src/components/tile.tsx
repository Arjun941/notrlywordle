
"use client";

import { cn } from "@/lib/utils";
import type { TileStatus } from "@/types";
import { cva, type VariantProps } from "class-variance-authority";

const tileVariants = cva(
  "aspect-square w-full h-full inline-flex items-center justify-center text-3xl md:text-4xl font-bold uppercase rounded-lg transition-all duration-300",
  {
    variants: {
      status: {
        empty: "border-2 border-border bg-transparent",
        typing: "border-2 border-primary bg-background scale-105",
        correct: "bg-tile-correct text-tile-correct-foreground border-tile-correct",
        present: "bg-tile-present text-tile-present-foreground border-tile-present",
        absent: "bg-tile-absent text-tile-absent-foreground border-tile-absent",
      },
    },
    defaultVariants: {
      status: "empty",
    },
  }
);

interface TileProps extends VariantProps<typeof tileVariants> {
  letter?: string;
  isRevealing?: boolean;
  revealDelay?: number;
}

export function Tile({
  letter,
  status,
  isRevealing,
  revealDelay,
}: TileProps) {
  const style = isRevealing ? { animationDelay: `${revealDelay}ms` } : {};

  return (
    <div
      className={cn(
        "transition-transform duration-300 ease-in-out",
        isRevealing && "animate-reveal"
      )}
      style={style}
    >
      <div
        className={cn(
          tileVariants({ status: status ?? "empty" }),
          letter && status === 'typing' && "animate-pop-in"
        )}
      >
        {letter}
      </div>
    </div>
  );
}
