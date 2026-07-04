import generateEmbedding from "./embeddingService.js";
import {searchPoints} from "./qdrantService.js";

// Lightweight lexical reranker to boost chunks containing exact query keywords
function rerankResults(query, results, topK = 5) {
    // Remove stop words and punctuation for cleaner matching
    const queryWords = query.toLowerCase().replace(/[^\w\s]/g, '').split(/\s+/).filter(w => w.length > 2);
    
    const scoredResults = results.map(res => {
        const text = res.payload.text.toLowerCase();
        let overlapScore = 0;
        
        queryWords.forEach(word => {
            if (text.includes(word)) {
                overlapScore += 0.05; // Boost score for exact word matches
            }
        });
        
        // Final score = Qdrant Semantic Score + Lexical Overlap Score
        return { 
            ...res, 
            finalScore: res.score + overlapScore 
        };
    });

    // Sort descending by final score
    scoredResults.sort((a, b) => b.finalScore - a.finalScore);
    
    return scoredResults.slice(0, topK);
}

async function search(query, persona, limit = 5) {
    try {
        console.log("🧠 Generating query embedding...");
        const vector = await generateEmbedding(query);

        console.log("🔍 Searching Qdrant (Top 10)...");
        // Fetch Top 10 from Qdrant initially
        const rawResults = await searchPoints(vector, persona, 10);
        
        console.log("⚖️ Reranking results...");
        // Rerank and return topK based on limit
        const finalResults = rerankResults(query, rawResults, limit);
        
        return finalResults;
    } catch (error) {
        console.error("Search Error:", error);
        throw error;
    }
}

export default search;