# AI-Powered Web Code Editor

A web-based code editor with AI features that allows you to write, run, and debug Python code directly in your browser. The editor includes AI-powered features like code explanation, error fixing, and code generation.

## Features

- **Code Editor**: Monaco-based editor with syntax highlighting for Python
- **Run Python in Browser**: Powered by Pyodide (Python compiled to WebAssembly)
- **AI Features**:
  - Code explanation
  - Error detection and fixing
  - Code generation from natural language prompts
- **Responsive Design**: Works on both desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm (comes with Node.js)
- A Hugging Face API key (for AI features)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/web-code-editor.git
   cd web-code-editor
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your Hugging Face API key:
   ```
   REACT_APP_HF_API_KEY=your_huggingface_api_key_here
   ```

### Running the Application

1. Start the development server:
   ```bash
   npm start
   ```

2. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## How to Use

1. **Write or paste** your Python code in the editor
2. **Run** the code using the ▶️ Run button
3. Use AI features:
   - **Explain**: Get an explanation of what your code does
   - **Fix Error**: Automatically detect and fix errors in your code
   - **Generate Code**: Describe what you want to achieve in natural language and let the AI generate the code for you

## Built With

- [React](https://reactjs.org/) - JavaScript library for building user interfaces
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - The code editor that powers VS Code
- [Pyodide](https://pyodide.org/) - Python with the scientific stack, compiled to WebAssembly
- [Hugging Face API](https://huggingface.co/) - For AI-powered code generation and analysis
- [Tailwind CSS](https://tailwindcss.com/) - For styling

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Thanks to the creators of Pyodide for making Python in the browser possible
- Hugging Face for their amazing AI models and API
- The open-source community for all the amazing tools and libraries
