import qdrant from "../config/qdrant.js";

const COLLECTION_NAME = "persona_documents";

// Upload a single vector to Qdrant
async function uploadPoint(id, vector, payload) {
    try {
        await qdrant.upsert(COLLECTION_NAME, {
            wait: true,
            points: [
                {
                    id,
                    vector,
                    payload,
                },
            ],
        });

        console.log(
            `✅ Uploaded Chunk ${payload.chunkIndex} (${payload.persona})`
        );

    } catch (error) {
        console.error("Qdrant Upload Error:", error);
        throw error;
    }
}

// Search similar vectors
async function searchPoints(vector, persona, limit = 5) {
    try {

        const result = await qdrant.search(COLLECTION_NAME, {
            vector,
            limit,
            payload: true,

            filter: {
                must: [
                    {
                        key: "persona",
                        match: {
                            value: persona,
                        },
                    },
                ],
            },
        });

        return result;

    } catch (error) {
        console.error("Qdrant Search Error:", error);
        throw error;
    }
}

export {
    uploadPoint,
    searchPoints,
};