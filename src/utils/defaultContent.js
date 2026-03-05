/**
 * utils/defaultContent.js
 * Default Markdown shown on first load — demonstrates all supported syntax.
 */

export const DEFAULT_CONTENT = `# Welcome to MD Reader ✦

A **fast**, _minimal_ Markdown editor and live previewer.
Edit on the left, see the result on the right — instantly.

---

## Typography

You can use **bold**, *italic*, ***bold italic***, ~~strikethrough~~,
and \`inline code\` anywhere in your text.

---

## Code Block

\`\`\`javascript
// utils/parser.js
export function parseMarkdown(md) {
  return md
    .replace(/\\*\\*(.+?)\\*\\*/g, '<strong>$1</strong>')
    .replace(/\\*(.+?)\\*/g,   '<em>$1</em>');
}
\`\`\`

---

## Table

| Syntax          | Result              |
|-----------------|---------------------|
| \`**bold**\`    | **bold**            |
| \`*italic*\`    | *italic*            |
| \`~~strike~~\`  | ~~strikethrough~~   |
| \`\`code\`\`    | \`inline code\`     |

---

## Lists

Unordered:
- Write clean Markdown
- Preview it in real time
- Export when done

Ordered:
1. Open a file or start typing
2. Switch between Edit / Split / View
3. Download your work

---

## Blockquote

> "Simplicity is the soul of efficiency."
> — Austin Freeman

---

## Links & Images

[View the Markdown Guide →](https://www.markdownguide.org)
`;
