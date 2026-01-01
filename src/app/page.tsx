'use client';

import { useState } from 'react';
import Setup from '@/components/Setup';
import Game from '@/components/Game';
import type { SetupConfig } from '@/lib/types';
import { useTheme } from '@/hooks/useTheme';
import { useAudio } from '@/hooks/useAudio';

export default function Home() {
  const [gameConfig, setGameConfig] = useState<SetupConfig | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { isMuted, toggleMute } = useAudio();

  const handleStart = (config: SetupConfig) => {
    setGameConfig(config);
  };

  const handleReset = () => {
    setGameConfig(null);
  };

  return (
    <>
      <div style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        display: 'flex',
        gap: '0.5rem',
        zIndex: 100,
      }}>
        <button
          onClick={toggleTheme}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '2px solid #ddd',
            fontSize: '1.25rem',
            cursor: 'pointer',
          }}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <button
          onClick={toggleMute}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '2px solid #ddd',
            fontSize: '1.25rem',
            cursor: 'pointer',
          }}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>

      {gameConfig ? (
        <Game config={gameConfig} onReset={handleReset} />
      ) : (
        <Setup onStart={handleStart} />
      )}
    </>
  );
}
