/**
 * utils/download.js
 * Helpers for triggering file downloads in the browser.
 */

/**
 * Download a text string as a file.
 * @param {string} content   - File text content
 * @param {string} filename  - Suggested filename (e.g. "readme.md")
 * @param {string} [type]    - MIME type (default: text/markdown)
 */
export function downloadFile(
  content,
  filename,
  type = 'text/markdown;charset=utf-8'
) {
  const blob = new Blob([content], { type });
  const url  = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href     = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
