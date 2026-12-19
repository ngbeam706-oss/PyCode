import React, { useEffect, useState, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { useTheme } from '../../hooks/useTheme';
import { loadSettings } from '../../services/settingsService';
import { Loader } from '../common/Loader';

export function PythonEditor({
  value,
  onChange,
  onRun,
  onSave,
  height = '420px',
  readOnly = false,
}) {
  const { resolvedTheme } = useTheme();
  const [editorSettings, setEditorSettings] = useState(() => loadSettings().editor);
  const onRunRef = useRef(onRun);
  const onSaveRef = useRef(onSave);

  useEffect(() => {
    onRunRef.current = onRun;
  }, [onRun]);

  useEffect(() => {
    onSaveRef.current = onSave;
  }, [onSave]);

  useEffect(() => {
    const handler = (e) => {
      if (e.detail?.editor) {
        setEditorSettings(e.detail.editor);
      }
    };
    window.addEventListener('pythonlab:settings-changed', handler);
    return () => window.removeEventListener('pythonlab:settings-changed', handler);
  }, []);

  const handleMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      onRunRef.current?.();
    });
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      onSaveRef.current?.();
    });
  };

  return (
    <div
      style={{
        height,
        width: '100%',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        backgroundColor: 'var(--color-surface)',
      }}
    >
      <Editor
        height="100%"
        language="python"
        theme={resolvedTheme === 'dark' ? 'vs-dark' : 'vs'}
        value={value}
        onChange={(val) => onChange?.(val ?? '')}
        onMount={handleMount}
        loading={<Loader label="Loading Monaco Editor..." />}
        options={{
          readOnly,
          fontFamily: `${editorSettings.fontFamily}, monospace`,
          fontSize: Number(editorSettings.fontSize) || 14,
          tabSize: Number(editorSettings.tabSize) || 4,
          insertSpaces: true,
          wordWrap: editorSettings.wordWrap || 'on',
          minimap: { enabled: Boolean(editorSettings.minimap) },
          lineNumbers: editorSettings.lineNumbers || 'on',
          autoIndent: editorSettings.autoIndent || 'full',
          matchBrackets: editorSettings.bracketMatching || 'always',
          folding: true,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 10, bottom: 10 },
          renderLineHighlight: 'line',
        }}
      />
    </div>
  );
}
