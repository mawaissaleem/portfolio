import React from 'react';
import styles from './ToggleButton.module.css';

function ToggleButton({ mode, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`${styles.toggleButton} ${mode === 'terminal' ? styles.terminal : styles.modern}`}
      aria-label={`Switch to ${mode === 'modern' ? 'terminal' : 'modern'} mode`}
    >
      {mode === 'modern' ? '💻 Terminal Mode' : '🎨 Modern Mode'}
    </button>
  );
}

export default ToggleButton;