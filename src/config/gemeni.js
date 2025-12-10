import { GoogleGenAI } from "@google/genai";

const api_key = "AIzaSyC9c5SCxjoz2nj9BCGRGEZaqZhqmfo__fA"
// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({ apiKey: api_key});

async function main(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  
  return response.text;
}

export default main;