/**
 * components/Toolbar/Toolbar.jsx
 * Top application bar: logo, stats, view-mode tabs, action buttons.
 */

import styles from './Toolbar.module.css';

const MODES = [
  { value: 'edit',    label: 'EDIT'  },
  { value: 'split',   label: 'SPLIT' },
  { value: 'preview', label: 'VIEW'  },
];

// ── Inline SVG icons (no external icon library needed) ──────────
function IconUpload() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
      <polyline points="17 8 12 3 7 8"/>
      <line x1="12" y1="3" x2="12" y2="15"/>
    </svg>
  );
}
function IconDownload() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" y1="15" x2="12" y2="3"/>
    </svg>
  );
}
function IconCopy() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <rect x="9" y="9" width="13" height="13" rx="2"/>
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
    </svg>
  );
}
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  );
}
function IconTrash() {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon}>
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
      <path d="M10 11v6M14 11v6"/>
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>
    </svg>
  );
}

// ── Component ───────────────────────────────────────────────────
export default function Toolbar({
  mode,
  setMode,
  stats,
  onUpload,
  onDownload,
  onCopyHtml,
  onClear,
  copied,
}) {
  return (
    <header className={styles.toolbar}>
      {/* Logo */}
      <div className={styles.logo}>
        <span className={styles.logoBadge}>MD</span>
        <span className={styles.logoName}>Reader</span>
      </div>

      {/* Stats */}
      <div className={styles.stats}>
        <span className={styles.statsHighlight}>{stats.words}</span>
        <span>words</span>
        <span className={styles.statsSep}>·</span>
        <span>{stats.lines}</span>
        <span>lines</span>
        <span className={styles.statsSep}>·</span>
        <span>~{stats.readTime} min read</span>
      </div>

      {/* View-mode tabs */}
      <nav className={styles.tabGroup} aria-label="View mode">
        {MODES.map(({ value, label }) => (
          <button
            key={value}
            className={`${styles.tab} ${mode === value ? styles.tabActive : ''}`}
            onClick={() => setMode(value)}
            aria-pressed={mode === value}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Action buttons */}
      <div className={styles.actions}>
        <button className={styles.btn} onClick={onUpload} title="Open .md file">
          <IconUpload /> Open
        </button>
        <button className={styles.btn} onClick={onDownload} title="Save as .md">
          <IconDownload /> Save
        </button>
        <button
          className={`${styles.btn} ${copied ? styles.btnSuccess : ''}`}
          onClick={onCopyHtml}
          title="Copy rendered HTML"
        >
          {copied ? <><IconCheck /> Copied!</> : <><IconCopy /> HTML</>}
        </button>
        <button
          className={`${styles.btn} ${styles.btnDanger}`}
          onClick={onClear}
          title="Clear editor"
        >
          <IconTrash />
        </button>
      </div>
    </header>
  );
}
