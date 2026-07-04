import OpenAi from "openai";
import dotenv from "dotenv";

dotenv.config()

const openrouter = new OpenAi({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: "https://openrouter.ai/api/v1"

});

export default openrouter;