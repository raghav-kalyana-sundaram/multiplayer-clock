# Multiplayer Chess Clock

A modern, mobile-first chess clock web application for 2-4 players with increment and delay support.

## Features

- **2-4 Players**: Support for games with 2, 3, or 4 players
- **Time Controls**:
  - Fischer Increment: Add time after each move
  - Bronstein Delay: Grace period before main time decreases
  - No Time Control: Simple countdown
- **Elimination System**: Players who run out of time are eliminated, game continues with remaining players
- **Visual Feedback**: Active player card with pulsing animation
- **Pause/Resume**: Full control over game state
- **Sound Effects**: Optional click sounds on turn changes
- **Dark/Light Theme**: Toggle between themes
- **LocalStorage**: Remembers your setup preferences
- **Mobile-First**: Optimized for mobile devices, works on tablets and desktop too

## Tech Stack

- **Next.js 14** with App Router
- **React 18** with hooks (useReducer for state management)
- **TypeScript** (strict mode)
- **CSS Modules** (vanilla CSS animations)
- **Jest + React Testing Library** for testing
- **Vercel** ready for deployment

## Getting Started

### Install dependencies:

```bash
npm install
```

### Run development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production:

```bash
npm run build
```

### Run tests:

```bash
npm test
```

## How to Use

### Setup Screen
1. Select number of players (2, 3, or 4)
2. Set base time in mm:ss format (e.g., "5:00")
3. Choose time control:
   - **None**: Simple countdown
   - **Increment**: Add seconds after each move
   - **Delay**: Grace period before time decreases
4. Optionally customize player names
5. Click "Start Game"

### Game Screen
- Tap the **active player's card** (highlighted in red with pulsing border) to end their turn
- Inactive player cards are dimmed and not tappable
- When a player's time reaches 0:00, they are eliminated
- Game continues until only one player remains
- Use **Pause** to pause the clock
- Use **Reset** to return to setup (requires confirmation)

### Settings (Top-Right Corner)
- 🌙/☀️ Toggle dark/light theme
- 🔇/🔊 Toggle sound effects

## Implementation Details

### State Management
- Uses React `useReducer` for predictable state transitions
- State machine: setup → running → paused/finished

### Timing
- Uses `requestAnimationFrame` for accurate timing
- Tracks elapsed time with `performance.now()` to avoid drift
- Tap debouncing (150ms) to prevent accidental double-taps

### Testing
- Unit tests for time formatting and game logic
- TDD approach throughout development
- 22 passing tests

## Project Structure

```
src/
├── app/              # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/       # React components
│   ├── Setup.tsx
│   ├── Game.tsx
│   ├── PlayerCard.tsx
│   ├── Controls.tsx
│   └── ResetModal.tsx
├── hooks/            # Custom React hooks
│   ├── useGameState.ts
│   ├── useAudio.ts
│   └── useTheme.ts
├── lib/              # Pure functions and utilities
│   ├── types.ts
│   ├── gameLogic.ts
│   ├── time.ts
│   └── constants.ts
├── styles/           # CSS Modules
└── __tests__/        # Test files
```

## Deployment

This app is configured for Vercel deployment:

```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

## License

ISC
