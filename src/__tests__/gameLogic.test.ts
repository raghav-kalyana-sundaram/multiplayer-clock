import { nextActiveIndex, countNonEliminated, createPlayers } from '@/lib/gameLogic';
import type { Player } from '@/lib/types';

describe('createPlayers', () => {
  it('creates players with correct initial state', () => {
    const players = createPlayers(3, 5000, ['Alice', 'Bob', 'Charlie']);
    
    expect(players).toHaveLength(3);
    expect(players[0].name).toBe('Alice');
    expect(players[1].name).toBe('Bob');
    expect(players[2].name).toBe('Charlie');
    expect(players[0].remainingMs).toBe(5000);
    expect(players[0].eliminated).toBe(false);
  });

  it('generates default names when not provided', () => {
    const players = createPlayers(2, 10000);
    
    expect(players[0].name).toBe('Player 1');
    expect(players[1].name).toBe('Player 2');
  });

  it('assigns unique IDs', () => {
    const players = createPlayers(3, 10000);
    const ids = players.map(p => p.id);
    const uniqueIds = new Set(ids);
    
    expect(uniqueIds.size).toBe(3);
  });
});

describe('nextActiveIndex', () => {
  const createTestPlayers = (eliminatedIndices: number[]): Player[] => {
    return [0, 1, 2, 3].map(i => ({
      id: `player-${i}`,
      name: `Player ${i + 1}`,
      remainingMs: eliminatedIndices.includes(i) ? 0 : 10000,
      eliminated: eliminatedIndices.includes(i),
    }));
  };

  it('advances to next player when no eliminations', () => {
    const players = createTestPlayers([]);
    
    expect(nextActiveIndex(players, 0)).toBe(1);
    expect(nextActiveIndex(players, 1)).toBe(2);
    expect(nextActiveIndex(players, 2)).toBe(3);
  });

  it('wraps around to first player', () => {
    const players = createTestPlayers([]);
    
    expect(nextActiveIndex(players, 3)).toBe(0);
  });

  it('skips eliminated players', () => {
    const players = createTestPlayers([1]);
    
    expect(nextActiveIndex(players, 0)).toBe(2);
    expect(nextActiveIndex(players, 3)).toBe(0);
  });

  it('skips multiple consecutive eliminated players', () => {
    const players = createTestPlayers([1, 2]);
    
    expect(nextActiveIndex(players, 0)).toBe(3);
    expect(nextActiveIndex(players, 3)).toBe(0);
  });

  it('returns -1 when all players are eliminated', () => {
    const players = createTestPlayers([0, 1, 2, 3]);
    
    expect(nextActiveIndex(players, 0)).toBe(-1);
  });

  it('returns -1 when only one non-eliminated player remains', () => {
    const players = createTestPlayers([0, 1, 2]);
    
    expect(nextActiveIndex(players, 3)).toBe(-1);
  });
});

describe('countNonEliminated', () => {
  it('counts non-eliminated players correctly', () => {
    const players: Player[] = [
      { id: '1', name: 'P1', remainingMs: 5000, eliminated: false },
      { id: '2', name: 'P2', remainingMs: 0, eliminated: true },
      { id: '3', name: 'P3', remainingMs: 3000, eliminated: false },
    ];
    
    expect(countNonEliminated(players)).toBe(2);
  });

  it('returns 0 when all eliminated', () => {
    const players: Player[] = [
      { id: '1', name: 'P1', remainingMs: 0, eliminated: true },
      { id: '2', name: 'P2', remainingMs: 0, eliminated: true },
    ];
    
    expect(countNonEliminated(players)).toBe(0);
  });

  it('returns count when none eliminated', () => {
    const players: Player[] = [
      { id: '1', name: 'P1', remainingMs: 5000, eliminated: false },
      { id: '2', name: 'P2', remainingMs: 5000, eliminated: false },
      { id: '3', name: 'P3', remainingMs: 5000, eliminated: false },
    ];
    
    expect(countNonEliminated(players)).toBe(3);
  });
});
