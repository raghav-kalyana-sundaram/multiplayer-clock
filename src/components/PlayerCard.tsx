'use client';

import type { Player } from '@/lib/types';
import { formatTime } from '@/lib/time';
import styles from '@/styles/PlayerCard.module.css';

type PlayerCardProps = {
  player: Player;
  isActive: boolean;
  onClick?: () => void;
};

export default function PlayerCard({ player, isActive, onClick }: PlayerCardProps) {
  const getCardClass = () => {
    if (player.eliminated) return `${styles.card} ${styles.eliminated}`;
    if (isActive) return `${styles.card} ${styles.active}`;
    return `${styles.card} ${styles.inactive}`;
  };

  return (
    <div 
      className={getCardClass()}
      onClick={isActive && !player.eliminated ? onClick : undefined}
    >
      <div className={styles.time}>
        {formatTime(player.remainingMs)}
      </div>
      <div className={styles.name}>
        {player.name}
      </div>
      {player.eliminated && (
        <div className={styles.eliminatedLabel}>OUT</div>
      )}
    </div>
  );
}
