/**
 * hooks/useStats.js
 * Derives word count, line count, char count and estimated read time
 * from a Markdown string. Memoised — only recalculates when text changes.
 */

import { useMemo } from 'react';

/**
 * @param {string} text - Raw Markdown source
 * @returns {{ words: number, lines: number, chars: number, readTime: number }}
 */
export function useStats(text) {
  return useMemo(() => {
    const words    = text.trim().split(/\s+/).filter(Boolean).length;
    const lines    = text.split('\n').length;
    const chars    = text.length;
    const readTime = Math.max(1, Math.ceil(words / 200)); // ~200 wpm average
    return { words, lines, chars, readTime };
  }, [text]);
}
