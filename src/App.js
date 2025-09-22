import { useState, useEffect } from 'react';
import CodeEditor from './components/CodeEditor';
import { explainCode, fixError, generateCode } from './services/ai';
import { loadPyodide, runPythonCode } from './utils/pyodide';

function App() {
  const [code, setCode] = useState("# Welcome to AI Code Editor!\n# Try writing some Python code here and click 'Run'\n\ndef greet(name):\n    return f\"Hello, {name}!\"\n\nprint(greet(\"World\"))");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPyodideReady, setIsPyodideReady] = useState(false);
  const [activeTab, setActiveTab] = useState('editor');
  const [prompt, setPrompt] = useState('');

  // Initialize Pyodide when the component mounts
  useEffect(() => {
    const initPyodide = async () => {
      try {
        setIsLoading(true);
        await loadPyodide();
        setIsPyodideReady(true);
        setOutput("Pyodide is ready! You can now run Python code.");
      } catch (error) {
        setOutput(`Error initializing Pyodide: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    };

    initPyodide();
  }, []);

  const handleRun = async () => {
    if (!isPyodideReady) {
      setOutput("Pyodide is still initializing. Please wait...");
      return;
    }

    try {
      setIsLoading(true);
      setOutput("Running code...");
      const result = await runPythonCode(code);
      setOutput(result);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExplain = async () => {
    if (!code.trim()) {
      setOutput("Please write some code first.");
      return;
    }

    try {
      setIsLoading(true);
      setOutput("Generating explanation...");
      const explanation = await explainCode(code);
      setOutput(`Explanation:\n${explanation}`);
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFix = async () => {
    if (!code.trim()) {
      setOutput("Please write some code first.");
      return;
    }

    try {
      setIsLoading(true);
      setOutput("Analyzing code for errors...");
      // First try to run the code to get the error
      try {
        await runPythonCode(code);
        setOutput("No errors found in the code!");
      } catch (error) {
        // If there's an error, try to fix it
        setOutput("Found an error. Trying to fix it...");
        const fixed = await fixError(code, error.message);
        setOutput(`Suggested fix:\n${fixed}`);
      }
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setOutput("Please enter a prompt for code generation.");
      return;
    }

    try {
      setIsLoading(true);
      setOutput("Generating code...");
      const generatedCode = await generateCode(prompt);
      setCode(generatedCode);
      setOutput("Code generated! Click 'Run' to execute it.");
    } catch (error) {
      setOutput(`Error: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Header */}
      <header className="bg-gray-800 p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-400">AI Code Editor</h1>
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveTab('editor')}
              className={`px-4 py-2 rounded-md ${activeTab === 'editor' ? 'bg-blue-600' : 'bg-gray-700'} hover:bg-blue-600 transition`}
            >
              Editor
            </button>
            <button
              onClick={() => setActiveTab('output')}
              className={`px-4 py-2 rounded-md ${activeTab === 'output' ? 'bg-blue-600' : 'bg-gray-700'} hover:bg-blue-600 transition`}
            >
              Output
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4">
        {/* Code Generation Prompt */}
        <div className="mb-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the code you want to generate..."
              className="flex-1 p-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:border-blue-500 focus:outline-none"
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md disabled:opacity-50 transition"
            >
              Generate Code
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          {/* Editor Section */}
          <div className={`${activeTab === 'editor' ? 'block' : 'hidden md:block'} flex-1 bg-gray-800 rounded-lg overflow-hidden shadow-lg`}>
            <div className="p-2 bg-gray-700 flex justify-between items-center">
              <span className="text-sm font-mono">main.py</span>
              <div className="flex space-x-2">
                <button
                  onClick={handleRun}
                  disabled={isLoading || !isPyodideReady}
                  className="px-3 py-1 bg-green-600 hover:bg-green-700 rounded text-sm disabled:opacity-50 transition"
                >
                  ▶ Run
                </button>
                <button
                  onClick={handleExplain}
                  disabled={isLoading}
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm disabled:opacity-50 transition"
                >
                  💡 Explain
                </button>
                <button
                  onClick={handleFix}
                  disabled={isLoading}
                  className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 rounded text-sm disabled:opacity-50 transition"
                >
                  🛠 Fix Error
                </button>
              </div>
            </div>
            <div className="h-[calc(100vh-300px)]">
              <CodeEditor code={code} setCode={setCode} language="python" />
            </div>
          </div>

          {/* Output Section */}
          <div className={`${activeTab === 'output' ? 'block' : 'hidden md:block'} md:w-1/3 bg-gray-800 rounded-lg overflow-hidden shadow-lg`}>
            <div className="p-2 bg-gray-700">
              <h2 className="text-sm font-mono">Output</h2>
            </div>
            <div className="p-4 h-[calc(100vh-300px)] overflow-auto font-mono text-sm bg-gray-900">
              {isLoading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                </div>
              ) : output ? (
                <pre className="whitespace-pre-wrap">{output}</pre>
              ) : (
                <div className="text-gray-500 italic">Output will appear here...</div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-8 p-4 text-center text-gray-500 text-sm">
        <p>AI Code Editor - Run Python in the browser with AI assistance</p>
        <p className="mt-1">
          {isPyodideReady ? (
            <span className="text-green-500">● Pyodide is ready</span>
          ) : (
            <span className="text-yellow-500">● Initializing Pyodide...</span>
          )}
        </p>
      </footer>
    </div>
  );
}

export default App;
