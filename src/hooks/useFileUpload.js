/**
 * hooks/useFileUpload.js
 * Manages a hidden <input type="file"> and exposes an `open()` trigger
 * plus an `onChange` handler that reads the file as text.
 */

import { useRef } from 'react';

/**
 * @param {(content: string, filename: string) => void} onLoad
 *   Called with the file text and filename once the file is read.
 *
 * @returns {{ ref: React.RefObject, open: () => void, onChange: Function }}
 */
export function useFileUpload(onLoad) {
  const ref = useRef(null);

  const open = () => ref.current?.click();

  const onChange = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => onLoad(e.target.result, file.name);
    reader.readAsText(file);

    // Reset so the same file can be re-opened
    event.target.value = '';
  };

  return { ref, open, onChange };
}
