/**
 * App.jsx
 * Root component. Owns all application state and wires together
 * Toolbar, Editor, Preview, and StatusBar.
 */

import { useState, useMemo, useCallback } from 'react';

import Toolbar   from './components/Toolbar/Toolbar.jsx';
import Editor    from './components/Editor/Editor.jsx';
import Preview   from './components/Preview/Preview.jsx';
import StatusBar from './components/StatusBar/StatusBar.jsx';

import { parseMarkdown }   from './utils/parser.js';
import { downloadFile }    from './utils/download.js';
import { DEFAULT_CONTENT } from './utils/defaultContent.js';
import { useStats }        from './hooks/useStats.js';
import { useFileUpload }   from './hooks/useFileUpload.js';
import { useCopyHtml }     from './hooks/useCopyHtml.js';

import styles from './App.module.css';

export default function App() {
  const [markdown, setMarkdown] = useState(DEFAULT_CONTENT);
  const [mode, setMode]         = useState('split');   // 'edit' | 'split' | 'preview'
  const [filename, setFilename] = useState('readme.md');

  // Derived state
  const html  = useMemo(() => parseMarkdown(markdown), [markdown]);
  const stats = useStats(markdown);

  // Hooks
  const { copied, copy } = useCopyHtml();

  const upload = useFileUpload((text, name) => {
    setMarkdown(text);
    setFilename(name);
  });

  // Handlers
  const handleCopyHtml = useCallback(() => copy(html), [copy, html]);

  const handleDownload = useCallback(() => {
    downloadFile(markdown, filename);
  }, [markdown, filename]);

  const handleClear = useCallback(() => {
    if (window.confirm('Clear the editor? This cannot be undone.')) {
      setMarkdown('');
    }
  }, []);

  const showEditor  = mode === 'edit'    || mode === 'split';
  const showPreview = mode === 'preview' || mode === 'split';

  return (
    <div className={styles.app}>
      <Toolbar
        mode={mode}
        setMode={setMode}
        stats={stats}
        onUpload={upload.open}
        onDownload={handleDownload}
        onCopyHtml={handleCopyHtml}
        onClear={handleClear}
        copied={copied}
      />

      <main className={styles.workspace}>
        {showEditor  && <Editor  value={markdown} onChange={setMarkdown} filename={filename} />}
        {showPreview && <Preview html={html} wordCount={stats.words} />}
      </main>

      <StatusBar filename={filename} stats={stats} mode={mode} />

      {/* Hidden file input controlled by useFileUpload */}
      <input
        ref={upload.ref}
        type="file"
        accept=".md,.txt,.markdown"
        onChange={upload.onChange}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
