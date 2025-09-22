import Editor from "@monaco-editor/react";

export default function CodeEditor({ code, setCode, language = "python" }) {
  return (
    <div className="h-full w-full">
      <Editor
        height="calc(100vh - 200px)"
        defaultLanguage={language}
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          wordWrap: "on",
          automaticLayout: true,
          scrollBeyondLastLine: false,
        }}
      />
    </div>
  );
}
