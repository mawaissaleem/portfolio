import { useState, useEffect } from 'react';

/**
 * Custom hook for terminal caret blinking animation
 * @param {number} interval - Blink interval in milliseconds (default: 500)
 * @returns {boolean} - Whether the caret should be visible
 */
export function useCaretBlink(interval = 500) {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setOn(prev => !prev), interval);
    return () => clearInterval(id);
  }, [interval]);

  return on;
}