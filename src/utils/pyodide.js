let pyodideInstance = null;

// Load Pyodide and initialize it
export const loadPyodide = async () => {
  if (window.pyodide) {
    return window.pyodide;
  }

  try {
    // Load Pyodide
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
    document.body.appendChild(script);

    return new Promise((resolve) => {
      script.onload = async () => {
        window.loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/'
        }).then((pyodide) => {
          pyodideInstance = pyodide;
          window.pyodide = pyodide;
          resolve(pyodide);
        });
      };
    });
  } catch (error) {
    console.error('Error loading Pyodide:', error);
    throw error;
  }
};

// Run Python code using Pyodide
export const runPythonCode = async (code) => {
  if (!pyodideInstance) {
    await loadPyodide();
  }

  try {
    // Add a wrapper to capture print statements
    const wrappedCode = `
import sys
from io import StringIO

old_stdout = sys.stdout
sys.stdout = mystdout = StringIO()

try:
    ${code.replace(/\n/g, '\n    ')}
    sys.stdout = old_stdout
    print(mystdout.getvalue())
except Exception as e:
    sys.stdout = old_stdout
    print(f"Error: {str(e)}")
`;

    const result = await pyodideInstance.runPythonAsync(wrappedCode);
    return result || "Code executed successfully (no output)";
  } catch (error) {
    return `Error: ${error.message}`;
  }
};
