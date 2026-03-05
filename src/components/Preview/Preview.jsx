/**
 * components/Preview/Preview.jsx
 * Renders parsed HTML from the Markdown source.
 * Uses dangerouslySetInnerHTML — content is sanitised by the parser
 * (HTML entities are escaped before regex transforms are applied).
 */

import styles from './Preview.module.css';

export default function Preview({ html, wordCount }) {
  return (
    <div className={styles.pane}>
      {/* Pane header */}
      <div className={styles.paneHeader}>
        <span className={styles.paneLabel}>◈ Rendered</span>
        <span className={styles.paneWordCount}>{wordCount} words</span>
      </div>

      {/* Rendered output */}
      <div
        className={styles.content}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
