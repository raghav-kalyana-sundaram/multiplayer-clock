'use client';

import type { GameStatus } from '@/lib/types';
import styles from '@/styles/Controls.module.css';

type ControlsProps = {
  status: GameStatus;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
};

export default function Controls({ status, onPause, onResume, onReset }: ControlsProps) {
  return (
    <div className={styles.controls}>
      {status === 'running' && (
        <button 
          className={`${styles.button} ${styles.pauseButton}`}
          onClick={onPause}
        >
          Pause
        </button>
      )}
      {status === 'paused' && (
        <button 
          className={`${styles.button} ${styles.resumeButton}`}
          onClick={onResume}
        >
          Resume
        </button>
      )}
      <button 
        className={`${styles.button} ${styles.resetButton}`}
        onClick={onReset}
      >
        Reset
      </button>
    </div>
  );
}
