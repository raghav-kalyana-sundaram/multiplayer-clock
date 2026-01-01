import { useReducer, useEffect, useRef } from 'react';
import type { GameState, SetupConfig, Player } from '@/lib/types';
import { createPlayers, nextActiveIndex, countNonEliminated } from '@/lib/gameLogic';
import { TAP_DEBOUNCE_MS } from '@/lib/constants';

type GameAction =
  | { type: 'START' }
  | { type: 'TICK'; nowMs: number }
  | { type: 'END_TURN' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESET' };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START':
      return {
        ...state,
        status: 'running',
        lastTickAtMs: performance.now(),
      };

    case 'TICK': {
      if (state.status !== 'running') return state;

      const dt = action.nowMs - state.lastTickAtMs;
      const newPlayers = [...state.players];
      const activePlayer = newPlayers[state.activeIndex];

      if (!activePlayer || activePlayer.eliminated) return state;

      let newDelayRemainingMs = state.delayRemainingMs;
      let playerEliminated = false;

      if (state.timeControl.mode === 'delay' && state.delayRemainingMs > 0) {
        newDelayRemainingMs = Math.max(0, state.delayRemainingMs - dt);
      } else {
        const newRemainingMs = Math.max(0, activePlayer.remainingMs - dt);
        activePlayer.remainingMs = newRemainingMs;

        if (newRemainingMs === 0 && !activePlayer.eliminated) {
          activePlayer.eliminated = true;
          playerEliminated = true;
        }
      }

      let newActiveIndex = state.activeIndex;
      let newStatus: GameState['status'] = state.status;

      if (playerEliminated) {
        const remainingCount = countNonEliminated(newPlayers);
        if (remainingCount <= 1) {
          newStatus = 'finished';
        } else {
          const nextIndex = nextActiveIndex(newPlayers, state.activeIndex);
          if (nextIndex === -1) {
            newStatus = 'finished';
          } else {
            newActiveIndex = nextIndex;
            newDelayRemainingMs =
              state.timeControl.mode === 'delay'
                ? state.timeControl.seconds * 1000
                : 0;
          }
        }
      }

      return {
        ...state,
        players: newPlayers,
        activeIndex: newActiveIndex,
        status: newStatus,
        delayRemainingMs: newDelayRemainingMs,
        lastTickAtMs: action.nowMs,
      };
    }

    case 'END_TURN': {
      if (state.status !== 'running') return state;

      const newPlayers = [...state.players];
      const currentPlayer = newPlayers[state.activeIndex];

      if (!currentPlayer || currentPlayer.eliminated) return state;

      if (state.timeControl.mode === 'increment') {
        currentPlayer.remainingMs += state.timeControl.seconds * 1000;
      }

      const nextIndex = nextActiveIndex(newPlayers, state.activeIndex);

      if (nextIndex === -1) {
        return {
          ...state,
          players: newPlayers,
          status: 'finished',
        };
      }

      const newDelayRemainingMs =
        state.timeControl.mode === 'delay'
          ? state.timeControl.seconds * 1000
          : 0;

      return {
        ...state,
        players: newPlayers,
        activeIndex: nextIndex,
        delayRemainingMs: newDelayRemainingMs,
        lastTickAtMs: performance.now(),
      };
    }

    case 'PAUSE':
      return {
        ...state,
        status: 'paused',
      };

    case 'RESUME':
      return {
        ...state,
        status: 'running',
        lastTickAtMs: performance.now(),
      };

    case 'RESET':
      return state;

    default:
      return state;
  }
}

export function useGameState(config: SetupConfig) {
  const initialState: GameState = {
    status: 'setup',
    players: createPlayers(config.playerCount, config.baseTimeMs, config.playerNames),
    activeIndex: 0,
    timeControl: config.timeControl,
    delayRemainingMs:
      config.timeControl.mode === 'delay' ? config.timeControl.seconds * 1000 : 0,
    lastTickAtMs: 0,
  };

  const [state, dispatch] = useReducer(gameReducer, initialState);
  const lastTapAtMs = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (state.status === 'running') {
      const tick = (nowMs: number) => {
        dispatch({ type: 'TICK', nowMs });
        rafIdRef.current = requestAnimationFrame(tick);
      };

      rafIdRef.current = requestAnimationFrame(tick);

      return () => {
        if (rafIdRef.current !== null) {
          cancelAnimationFrame(rafIdRef.current);
        }
      };
    }
  }, [state.status]);

  const start = () => {
    dispatch({ type: 'START' });
  };

  const endTurn = () => {
    const now = performance.now();
    if (now - lastTapAtMs.current < TAP_DEBOUNCE_MS) {
      return;
    }
    lastTapAtMs.current = now;
    dispatch({ type: 'END_TURN' });
  };

  const pause = () => {
    dispatch({ type: 'PAUSE' });
  };

  const resume = () => {
    dispatch({ type: 'RESUME' });
  };

  const reset = () => {
    dispatch({ type: 'RESET' });
  };

  return {
    state,
    start,
    endTurn,
    pause,
    resume,
    reset,
  };
}
