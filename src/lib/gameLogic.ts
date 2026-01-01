import type { Player } from './types';

export function createPlayers(
  count: number,
  baseTimeMs: number,
  names?: string[]
): Player[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `player-${i}-${Date.now()}`,
    name: names?.[i] || `Player ${i + 1}`,
    remainingMs: baseTimeMs,
    eliminated: false,
  }));
}

export function nextActiveIndex(players: Player[], currentIndex: number): number {
  const nonEliminatedCount = countNonEliminated(players);
  
  if (nonEliminatedCount <= 1) {
    return -1;
  }
  
  let nextIndex = (currentIndex + 1) % players.length;
  let attempts = 0;
  
  while (players[nextIndex].eliminated && attempts < players.length) {
    nextIndex = (nextIndex + 1) % players.length;
    attempts++;
  }
  
  if (attempts >= players.length) {
    return -1;
  }
  
  return nextIndex;
}

export function countNonEliminated(players: Player[]): number {
  return players.filter(p => !p.eliminated).length;
}
