'use client';

import { useState, useEffect, useRef } from 'react';
import type { SetupConfig } from '@/lib/types';
import { useGameState } from '@/hooks/useGameState';
import { useAudio } from '@/hooks/useAudio';
import PlayerCard from './PlayerCard';
import Controls from './Controls';
import ResetModal from './ResetModal';
import { countNonEliminated } from '@/lib/gameLogic';
import styles from '@/styles/Game.module.css';

type GameProps = {
  config: SetupConfig;
  onReset: () => void;
};

export default function Game({ config, onReset }: GameProps) {
  const { state, start, endTurn, pause, resume } = useGameState(config);
  const { playClick } = useAudio();
  const [showResetModal, setShowResetModal] = useState(false);
  const prevActiveIndexRef = useRef(state.activeIndex);

  useEffect(() => {
    if (state.status === 'setup') {
      start();
    }
  }, []);

  useEffect(() => {
    if (state.activeIndex !== prevActiveIndexRef.current && state.status === 'running') {
      playClick();
      prevActiveIndexRef.current = state.activeIndex;
    }
  }, [state.activeIndex, state.status, playClick]);

  const handleResetClick = () => {
    setShowResetModal(true);
  };

  const handleResetConfirm = () => {
    setShowResetModal(false);
    onReset();
  };

  const handleResetCancel = () => {
    setShowResetModal(false);
  };

  const getWinner = () => {
    const nonEliminated = state.players.filter(p => !p.eliminated);
    return nonEliminated.length === 1 ? nonEliminated[0] : null;
  };

  const winner = state.status === 'finished' ? getWinner() : null;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{config.playerCount} Player Clock</h2>

      <div className={styles.cards}>
        {state.players.map((player, index) => (
          <PlayerCard
            key={player.id}
            player={player}
            isActive={index === state.activeIndex && state.status === 'running'}
            onClick={endTurn}
          />
        ))}
      </div>

      {winner && (
        <div className={styles.winner}>
          <div className={styles.winnerTitle}>Winner!</div>
          <div className={styles.winnerName}>{winner.name}</div>
        </div>
      )}

      <Controls
        status={state.status}
        onPause={pause}
        onResume={resume}
        onReset={handleResetClick}
      />

      {showResetModal && (
        <ResetModal
          onConfirm={handleResetConfirm}
          onCancel={handleResetCancel}
        />
      )}
    </div>
  );
}
