/**
 * components/Editor/Editor.jsx
 * Markdown source editor with line numbers, monospace font, and
 * Tab-key indentation support.
 */

import { useRef, useCallback } from 'react';
import styles from './Editor.module.css';

export default function Editor({ value, onChange, filename }) {
  const textareaRef = useRef(null);

  // Insert two spaces on Tab instead of moving focus
  const handleKeyDown = useCallback((e) => {
    if (e.key !== 'Tab') return;
    e.preventDefault();
    const el    = e.target;
    const start = el.selectionStart;
    const end   = el.selectionEnd;
    const next  = value.substring(0, start) + '  ' + value.substring(end);
    onChange(next);
    // Restore cursor after React re-render
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = start + 2;
    });
  }, [value, onChange]);

  const lines = value.split('\n');

  return (
    <div className={styles.pane}>
      {/* Pane header */}
      <div className={styles.paneHeader}>
        <span className={styles.paneLabel}>✦ Source</span>
        <span className={styles.paneFilename}>{filename}</span>
      </div>

      {/* Editor body */}
      <div className={styles.body}>
        {/* Line numbers */}
        <div className={styles.lineNumbers} aria-hidden="true">
          {lines.map((_, i) => (
            <span key={i} className={styles.lineNum}>{i + 1}</span>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          placeholder="Start writing Markdown here..."
          aria-label="Markdown editor"
        />
      </div>
    </div>
  );
}
