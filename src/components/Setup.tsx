'use client';

import { useState, useEffect } from 'react';
import type { SetupConfig, TimeControl } from '@/lib/types';
import { parseTimeInput, formatTime } from '@/lib/time';
import styles from '@/styles/Setup.module.css';

type SetupProps = {
  onStart: (config: SetupConfig) => void;
};

export default function Setup({ onStart }: SetupProps) {
  const [playerCount, setPlayerCount] = useState<2 | 3 | 4>(2);
  const [timeInput, setTimeInput] = useState('5:00');
  const [timeControlMode, setTimeControlMode] = useState<'none' | 'increment' | 'delay'>('none');
  const [incrementSeconds, setIncrementSeconds] = useState(0);
  const [delaySeconds, setDelaySeconds] = useState(0);
  const [playerNames, setPlayerNames] = useState<string[]>(['', '']);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('setup-preferences');
      if (saved) {
        try {
          const prefs = JSON.parse(saved);
          setPlayerCount(prefs.playerCount || 2);
          setTimeInput(prefs.timeInput || '5:00');
          setTimeControlMode(prefs.timeControlMode || 'none');
          setIncrementSeconds(prefs.incrementSeconds || 0);
          setDelaySeconds(prefs.delaySeconds || 0);
          setPlayerNames(prefs.playerNames || ['', '']);
        } catch (e) {
          console.error('Failed to load preferences', e);
        }
      }
    }
  }, []);

  const savePreferences = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('setup-preferences', JSON.stringify({
        playerCount,
        timeInput,
        timeControlMode,
        incrementSeconds,
        delaySeconds,
        playerNames,
      }));
    }
  };

  const handlePlayerCountChange = (count: 2 | 3 | 4) => {
    setPlayerCount(count);
    setPlayerNames(prev => {
      const newNames = [...prev];
      while (newNames.length < count) {
        newNames.push('');
      }
      return newNames.slice(0, count);
    });
  };

  const handlePlayerNameChange = (index: number, name: string) => {
    setPlayerNames(prev => {
      const newNames = [...prev];
      newNames[index] = name;
      return newNames;
    });
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    const baseTimeMs = parseTimeInput(timeInput);
    if (baseTimeMs <= 0) {
      newErrors.time = 'Time must be greater than 0:00';
    }
    
    if (timeControlMode === 'increment' && incrementSeconds < 0) {
      newErrors.increment = 'Increment must be >= 0';
    }
    
    if (timeControlMode === 'delay' && delaySeconds < 0) {
      newErrors.delay = 'Delay must be >= 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    savePreferences();
    
    const baseTimeMs = parseTimeInput(timeInput);
    
    let timeControl: TimeControl;
    if (timeControlMode === 'increment') {
      timeControl = { mode: 'increment', seconds: incrementSeconds };
    } else if (timeControlMode === 'delay') {
      timeControl = { mode: 'delay', seconds: delaySeconds };
    } else {
      timeControl = { mode: 'none' };
    }
    
    const finalNames = playerNames.map((name, i) => 
      name.trim() || `Player ${i + 1}`
    );
    
    onStart({
      playerCount,
      baseTimeMs,
      timeControl,
      playerNames: finalNames,
    });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Multiplayer Chess Clock</h1>
      
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Number of Players</label>
          <div className={styles.radioGroup}>
            {([2, 3, 4] as const).map(count => (
              <div key={count} className={styles.radioOption}>
                <input
                  type="radio"
                  id={`players-${count}`}
                  name="playerCount"
                  value={count}
                  checked={playerCount === count}
                  onChange={() => handlePlayerCountChange(count)}
                />
                <label htmlFor={`players-${count}`} className={styles.radioLabel}>
                  {count}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="time" className={styles.label}>
            Base Time (mm:ss)
          </label>
          <input
            type="text"
            id="time"
            className={`${styles.timeInput} ${errors.time ? styles.invalid : ''}`}
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
            placeholder="5:00"
          />
          {errors.time && <div className={styles.error}>{errors.time}</div>}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Time Control</label>
          <div className={styles.radioGroup}>
            <div className={styles.radioOption}>
              <input
                type="radio"
                id="control-none"
                name="timeControl"
                value="none"
                checked={timeControlMode === 'none'}
                onChange={() => setTimeControlMode('none')}
              />
              <label htmlFor="control-none" className={styles.radioLabel}>
                None
              </label>
            </div>
            <div className={styles.radioOption}>
              <input
                type="radio"
                id="control-increment"
                name="timeControl"
                value="increment"
                checked={timeControlMode === 'increment'}
                onChange={() => setTimeControlMode('increment')}
              />
              <label htmlFor="control-increment" className={styles.radioLabel}>
                Increment
              </label>
            </div>
            <div className={styles.radioOption}>
              <input
                type="radio"
                id="control-delay"
                name="timeControl"
                value="delay"
                checked={timeControlMode === 'delay'}
                onChange={() => setTimeControlMode('delay')}
              />
              <label htmlFor="control-delay" className={styles.radioLabel}>
                Delay
              </label>
            </div>
          </div>
        </div>

        {timeControlMode === 'increment' && (
          <div className={styles.formGroup}>
            <label htmlFor="increment" className={styles.label}>
              Increment (seconds)
            </label>
            <input
              type="number"
              id="increment"
              className={styles.numberInput}
              value={incrementSeconds}
              onChange={(e) => setIncrementSeconds(Math.max(0, parseInt(e.target.value) || 0))}
              min="0"
            />
            {errors.increment && <div className={styles.error}>{errors.increment}</div>}
          </div>
        )}

        {timeControlMode === 'delay' && (
          <div className={styles.formGroup}>
            <label htmlFor="delay" className={styles.label}>
              Delay (seconds)
            </label>
            <input
              type="number"
              id="delay"
              className={styles.numberInput}
              value={delaySeconds}
              onChange={(e) => setDelaySeconds(Math.max(0, parseInt(e.target.value) || 0))}
              min="0"
            />
            {errors.delay && <div className={styles.error}>{errors.delay}</div>}
          </div>
        )}

        <div className={styles.formGroup}>
          <label className={styles.label}>Player Names (optional)</label>
          <div className={styles.playerNames}>
            {playerNames.map((name, i) => (
              <input
                key={i}
                type="text"
                className={styles.textInput}
                value={name}
                onChange={(e) => handlePlayerNameChange(i, e.target.value)}
                placeholder={`Player ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <button type="submit" className={styles.startButton}>
          Start Game
        </button>
      </form>
    </div>
  );
}
