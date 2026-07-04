import openrouter from "../config/openrouter.js";

async function generateEmbedding(text) {
    try{
        const response = await openrouter.embeddings.create({
            model: "Qwen/Qwen3-Embedding-8B",
            input: text
        });
        return response.data[0].embedding;
    }catch(error){
        console.error("Embedding Error:", error);
        throw error
    }
}

export default generateEmbedding;