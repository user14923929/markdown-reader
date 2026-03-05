/**
 * components/StatusBar/StatusBar.jsx
 * Bottom status bar: filename, char count, current mode, version.
 */

import styles from './StatusBar.module.css';

export default function StatusBar({ filename, stats, mode }) {
  return (
    <div className={styles.statusbar}>
      <div className={styles.left}>
        <span className={styles.item}>
          <span className={styles.dot} aria-hidden="true" />
          {filename}
        </span>
        <span className={styles.item}>{stats.chars} chars</span>
      </div>

      <div className={styles.right}>
        <span className={styles.item}>MODE: {mode.toUpperCase()}</span>
        <span className={styles.item}>MD Reader v1.0</span>
      </div>
    </div>
  );
}
