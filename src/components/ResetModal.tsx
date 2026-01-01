'use client';

import styles from '@/styles/ResetModal.module.css';

type ResetModalProps = {
  onConfirm: () => void;
  onCancel: () => void;
};

export default function ResetModal({ onConfirm, onCancel }: ResetModalProps) {
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Reset Game?</h2>
        <p className={styles.message}>
          This will end the current game and return to setup.
        </p>
        <div className={styles.buttons}>
          <button 
            className={`${styles.button} ${styles.cancelButton}`}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            className={`${styles.button} ${styles.confirmButton}`}
            onClick={onConfirm}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
