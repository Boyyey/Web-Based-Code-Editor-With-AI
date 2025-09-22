import axios from "axios";

const API_URL = "https://api-inference.huggingface.co/models/bigcode/starcoderbase";
const API_TOKEN = process.env.REACT_APP_HF_API_KEY || "";

export async function explainCode(code) {
  try {
    const prompt = `Explain what this Python code does in simple terms:\n\n${code}`;
    const response = await axios.post(
      API_URL,
      { inputs: prompt, parameters: { max_length: 200 } },
      { 
        headers: { 
          Authorization: `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json'
        } 
      }
    );
    return response.data[0]?.generated_text || "Could not generate explanation.";
  } catch (error) {
    console.error("Error explaining code:", error);
    return "Failed to explain code. Please try again later.";
  }
}

export async function fixError(code, error) {
  try {
    const prompt = `The following Python code has an error. Please suggest a fix and explain what was wrong.\n\nCode:\n${code}\n\nError: ${error}\n\nFix:`;
    const response = await axios.post(
      API_URL,
      { inputs: prompt, parameters: { max_length: 300 } },
      { 
        headers: { 
          Authorization: `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json'
        } 
      }
    );
    return response.data[0]?.generated_text || "Could not generate fix.";
  } catch (error) {
    console.error("Error fixing code:", error);
    return "Failed to fix code. Please try again later.";
  }
}

export async function generateCode(prompt) {
  try {
    const response = await axios.post(
      API_URL,
      { 
        inputs: `Generate Python code for: ${prompt}`,
        parameters: { max_length: 500 }
      },
      { 
        headers: { 
          Authorization: `Bearer ${API_TOKEN}`,
          'Content-Type': 'application/json'
        } 
      }
    );
    return response.data[0]?.generated_text || "Could not generate code.";
  } catch (error) {
    console.error("Error generating code:", error);
    return "Failed to generate code. Please try again later.";
  }
}
