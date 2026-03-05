/**
 * hooks/useCopyHtml.js
 * Copies a string to the clipboard and flips a `copied` flag
 * back to false after a short delay.
 */

import { useState, useCallback } from 'react';

/**
 * @param {number} [resetMs=2000]  How long to show the "copied" state
 * @returns {{ copied: boolean, copy: (text: string) => void }}
 */
export function useCopyHtml(resetMs = 2000) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback((text) => {
    navigator.clipboard.writeText(text).catch(console.error);
    setCopied(true);
    setTimeout(() => setCopied(false), resetMs);
  }, [resetMs]);

  return { copied, copy };
}
