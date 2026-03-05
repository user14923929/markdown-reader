# MD Reader

A fast, minimal Markdown editor and live previewer built with **React + Vite**.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

## Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
markdown-reader/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Editor/
│   │   │   ├── Editor.jsx          # Textarea with line numbers & Tab support
│   │   │   └── Editor.module.css
│   │   ├── Preview/
│   │   │   ├── Preview.jsx         # Renders parsed HTML
│   │   │   └── Preview.module.css
│   │   ├── Toolbar/
│   │   │   ├── Toolbar.jsx         # Logo, stats, mode tabs, action buttons
│   │   │   └── Toolbar.module.css
│   │   └── StatusBar/
│   │       ├── StatusBar.jsx       # Bottom status bar
│   │       └── StatusBar.module.css
│   ├── hooks/
│   │   ├── useStats.js             # Word / line / char / read-time counts
│   │   ├── useFileUpload.js        # Hidden file input logic
│   │   └── useCopyHtml.js          # Clipboard + copied-state toggle
│   ├── utils/
│   │   ├── parser.js               # Markdown → HTML (no external deps)
│   │   ├── download.js             # Browser file download helper
│   │   └── defaultContent.js      # Demo Markdown shown on first load
│   ├── styles/
│   │   ├── global.css              # Reset, scrollbar, keyframe animations
│   │   └── variables.css           # CSS custom properties (design tokens)
│   ├── App.jsx                     # Root component — owns all state
│   ├── App.module.css
│   └── main.jsx                    # ReactDOM entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## Features

- **Live split-view** — edit and preview side by side
- **Line numbers** in the editor
- **Tab key** inserts 2 spaces
- **Open** any `.md` / `.txt` file from disk
- **Save** the current document as `.md`
- **Copy HTML** — rendered output to clipboard
- **Stats** — word count, line count, estimated read time
- Zero external runtime dependencies (parser is hand-rolled)

Made with Claude