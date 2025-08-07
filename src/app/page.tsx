
"use client";

import { Button } from "@/components/ui/button";
import { Gamepad2 } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <main className="flex-grow flex flex-col items-center justify-center">
        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-4 font-headline animate-fade-in-down">
          NotReallyWordle
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in-up">
          The ultimate word puzzle challenge. Sharpen your mind, expand your
          vocabulary, and compete with friends to see who is the true word
          master.
        </p>
        <div className="animate-fade-in-up animation-delay-400">
          <Button asChild size="lg">
            <Link href="/play">
              <Gamepad2 className="mr-2 h-5 w-5" />
              Play Now
            </Link>
          </Button>
        </div>
      </main>
      <footer className="py-4 text-sm text-muted-foreground">
        <p>Built with Next.js and Firebase.</p>
      </footer>
    </div>
  );
}
