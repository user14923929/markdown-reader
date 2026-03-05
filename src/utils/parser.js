/**
 * utils/parser.js
 * Lightweight Markdown → HTML parser (no external dependencies).
 * Supports: headings, bold/italic/strike, blockquotes, HR, ordered &
 * unordered lists, fenced code blocks, inline code, links, images, tables.
 */

/**
 * Escape HTML special characters to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Parse a Markdown string and return an HTML string.
 * @param {string} markdown
 * @returns {string}
 */
export function parseMarkdown(markdown) {
  if (!markdown) return '';

  let html = escapeHtml(markdown);

  // ── Fenced code blocks  ``` lang \n code ``` ─────────────────
  html = html.replace(/```(\w*)\n?([\s\S]*?)```/g, (_, lang, code) =>
    `<pre data-lang="${lang || 'code'}"><code>${code.trim()}</code></pre>`
  );

  // ── Inline code  `text` ──────────────────────────────────────
  html = html.replace(/`([^`\n]+)`/g, '<code>$1</code>');

  // ── Headings  # to ###### ────────────────────────────────────
  for (let level = 6; level >= 1; level--) {
    const hashes = '#'.repeat(level);
    html = html.replace(
      new RegExp(`^${hashes}\\s(.+)$`, 'gm'),
      `<h${level}>$1</h${level}>`
    );
  }

  // ── Blockquotes  > text ──────────────────────────────────────
  html = html.replace(/^&gt;\s(.+)$/gm, '<blockquote>$1</blockquote>');

  // ── Horizontal rule  --- ─────────────────────────────────────
  html = html.replace(/^---$/gm, '<hr/>');

  // ── Bold + Italic  ***text*** ────────────────────────────────
  html = html.replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>');

  // ── Bold  **text** ───────────────────────────────────────────
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__(.+?)__/g,     '<strong>$1</strong>');

  // ── Italic  *text* ───────────────────────────────────────────
  html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
  html = html.replace(/_(.+?)_/g,   '<em>$1</em>');

  // ── Strikethrough  ~~text~~ ──────────────────────────────────
  html = html.replace(/~~(.+?)~~/g, '<del>$1</del>');

  // ── Images (before links)  ![alt](url) ──────────────────────
  html = html.replace(
    /!\[([^\]]*)\]\(([^)]+)\)/g,
    '<img src="$2" alt="$1" loading="lazy"/>'
  );

  // ── Links  [label](url) ──────────────────────────────────────
  html = html.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  );

  // ── Tables  | head | \n | --- | \n | cell | ──────────────────
  html = html.replace(
    /(\|.+\|\n)((?:\|[-: ]+\|)+\n)((?:\|.+\|\n?)*)/g,
    (_, head, _sep, body) => {
      const ths = head
        .split('|').filter(c => c.trim())
        .map(c => `<th>${c.trim()}</th>`).join('');
      const rows = body.trim().split('\n').map(row => {
        const tds = row
          .split('|').filter(c => c.trim())
          .map(c => `<td>${c.trim()}</td>`).join('');
        return `<tr>${tds}</tr>`;
      }).join('');
      return `<table><thead><tr>${ths}</tr></thead><tbody>${rows}</tbody></table>`;
    }
  );

  // ── Unordered lists  - item ──────────────────────────────────
  html = html.replace(/((?:^[-*+]\s.+$\n?)+)/gm, match => {
    const items = match.trim().split('\n')
      .map(l => `<li>${l.replace(/^[-*+]\s/, '')}</li>`).join('');
    return `<ul>${items}</ul>`;
  });

  // ── Ordered lists  1. item ───────────────────────────────────
  html = html.replace(/((?:^\d+\.\s.+$\n?)+)/gm, match => {
    const items = match.trim().split('\n')
      .map(l => `<li>${l.replace(/^\d+\.\s/, '')}</li>`).join('');
    return `<ol>${items}</ol>`;
  });

  // ── Paragraphs (lines not starting with a block tag) ─────────
  html = html.replace(/^(?!<[a-zA-Z]).+$/gm, line =>
    line.trim() ? `<p>${line}</p>` : ''
  );

  return html;
}
