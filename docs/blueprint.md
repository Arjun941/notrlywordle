# **App Name**: LexiSolve

## Core Features:

- Guess Grid: Display six rows of letter tiles to represent the user's guesses.
- Word Input: Present an input method to allow users to guess five letter words
- Feedback Logic: Returns feedback (green, yellow, or gray) for each letter in the word. The tool determines whether a user guess conforms to the app rules, based on a word list.
- Tile Coloring: Provide visual color feedback on tiles (green, yellow, gray) corresponding to guess accuracy.
- Word Validation: Verify user-submitted words against a stored dictionary of five-letter words, retrieved locally from a file named valid-wordle-words.txt.
- Target Selection: Choose a random, valid 5-letter word as the solution at the beginning of each game. Persist this through the session
- Game Over Display: Present a game-over screen including the option for the user to start a new game

## Style Guidelines:

- Primary color: Off-black (#121212) for a sophisticated, focused interface.
- Background color: Near-white (#F0F0F0) provides high contrast and readability.
- Accent color: A muted gray (#8E8E93) offers subtle highlights without distracting from the gameplay.
- Body and headline font: 'Roboto', a grotesque-style sans-serif. The fonts look should have a modern, machined, objective, and neutral vibe.
- Code font: 'Source Code Pro' for displaying code snippets.
- Simple, clear icons for 'New Game' and potential future features.
- Subtle animations when letters are entered, and when feedback is revealed after each guess.