import Editor from '@monaco-editor/react';

interface CodeEditorProps {
  code: string;
  onChange: (value: string | undefined) => void;
  highlightLine?: string;
}

export function CodeEditor({ code, onChange }: CodeEditorProps) {
  // Normally we would use the monarch logic to mark current line,
  // but for simplicity without deep configurations, we can rely on standard monaco features
  // Monaco doesn't let us pass highlight easily via props without ref. So we rely on a minimal approach here.

  return (
    <div className="h-full w-full rounded-md overflow-hidden border border-slate-200">
      <Editor
        height="100%"
        defaultLanguage="python"
        theme="vs-dark"
        value={code}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          padding: { top: 16 },
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
}
