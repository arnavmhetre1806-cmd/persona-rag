import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function run() {
  const models = await gemini.models.list();
  for await (const model of models) {
    if (model.name.includes('flash')) {
      console.log(model.name);
    }
  }
}
run();
