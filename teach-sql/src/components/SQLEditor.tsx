import React, { useRef, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, Save, Download } from 'lucide-react';

interface SQLEditorProps {
  value: string;
  onChange: (value: string) => void;
  onExecute?: () => void;
  height?: string;
}

export const SQLEditor: React.FC<SQLEditorProps> = ({
  value,
  onChange,
  onExecute,
  height = '400px'
}) => {
  const editorRef = useRef<any>(null);

  const handleEditorDidMount = (editor: any, monaco: any) => {
    editorRef.current = editor;

    monaco.languages.sql = monaco.languages.sql || {};
    monaco.languages.setMonarchTokensProvider('sql', {
      tokenizer: {
        root: [
          [/\b(SELECT|FROM|WHERE|JOIN|INNER|LEFT|RIGHT|OUTER|GROUP BY|ORDER BY|HAVING|DISTINCT|COUNT|SUM|AVG|MIN|MAX|AS|AND|OR|NOT|IN|LIKE|BETWEEN)\b/i, 'keyword'],
          [/'[^']*'/, 'string'],
          [/"[^"]*"/, 'string'],
          [/\d+/, 'number'],
          [/[a-zA-Z_][a-zA-Z0-9_]*/, 'identifier'],
          [/[;,()=<>!]/, 'delimiter'],
        ]
      }
    });

    monaco.editor.defineTheme('sqlTheme', {
      base: 'vs',
      inherit: true,
      rules: [
        { token: 'keyword', foreground: '#0066CC', fontStyle: 'bold' },
        { token: 'string', foreground: '#009900' },
        { token: 'number', foreground: '#FF6600' },
        { token: 'identifier', foreground: '#333333' },
      ],
      colors: {
        'editor.foreground': '#000000',
        'editor.background': '#FFFFFF',
        'editorCursor.foreground': '#000000',
        'editor.lineHighlightBackground': '#F5F5F5',
        'editorLineNumber.foreground': '#999999',
      }
    });

    monaco.editor.setTheme('sqlTheme');
  };

  const handleExecute = () => {
    if (onExecute) {
      onExecute();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
      event.preventDefault();
      handleExecute();
    }
  };

  return (
    <div className="sql-editor">
      <div className="editor-header">
        <div className="editor-title">
          <h3>SQL Query</h3>
        </div>
        <div className="editor-actions">
          <button 
            className="btn btn-primary btn-sm"
            onClick={handleExecute}
            title="Execute Query (Ctrl+Enter)"
          >
            <Play size={16} />
            <span>Execute</span>
          </button>
          <button className="btn btn-secondary btn-sm" title="Save Query">
            <Save size={16} />
          </button>
          <button className="btn btn-secondary btn-sm" title="Export Query">
            <Download size={16} />
          </button>
        </div>
      </div>
      
      <div 
        className="editor-container"
        onKeyDown={handleKeyDown}
      >
        <Editor
          height={height}
          defaultLanguage="sql"
          value={value}
          onChange={(newValue) => onChange(newValue || '')}
          onMount={handleEditorDidMount}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            renderWhitespace: 'selection',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            tabSize: 2,
            insertSpaces: true,
          }}
        />
      </div>
    </div>
  );
};