import fs from "fs/promises";
import generateEmbedding from "./embeddingService.js";
import { uploadPoint } from "./qdrantService.js";

// Sleep function for retry delay
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function ingestData() {
    try {
        console.log("📖 Reading chunk file...");

        const file = await fs.readFile(
            "./data/chunks/hitesh sir/youtube_en.json",
            "utf-8"
        );

        const chunks = JSON.parse(file);

        console.log(`✅ Total Chunks: ${chunks.length}`);
        

        // Resume from chunk 190
        for (const chunk of chunks) {

            console.log(
                `🧠 Embedding Chunk ${chunk.chunkIndex + 1}/${chunks.length}`
            );

            let embedding = null;

            // Retry embedding up to 3 times
            for (let attempt = 1; attempt <= 3; attempt++) {

                try {

                    embedding = await generateEmbedding(chunk.text);

                    break;

                } catch (error) {

                    console.log(
                        `⚠️ Attempt ${attempt}/3 failed for Chunk ${chunk.chunkIndex}`
                    );

                    console.log(error.message);

                    if (attempt === 3) {

                        console.log(
                            `❌ Skipping Chunk ${chunk.chunkIndex}\n`
                        );

                        break;
                    }

                    console.log("⏳ Waiting 3 seconds before retry...\n");

                    await sleep(3000);
                }
            }

            // Skip this chunk if embedding failed
            if (!embedding) {
                continue;
            }

            const payload = {
                persona: chunk.persona,
                channel: chunk.channel,
                source: chunk.source,
                language: chunk.language,
                sourceId: chunk.sourceId,
                title: chunk.title,
                chunkIndex: chunk.chunkIndex,
                text: chunk.text
            };

            try {

                await uploadPoint(
                    chunk.chunkId,
                    embedding,
                    payload
                );

            } catch (error) {

                console.log(
                    `❌ Upload failed for Chunk ${chunk.chunkIndex}`
                );

                console.log(error.message);

                continue;
            }

            // Progress every 10 chunks
            if ((chunk.chunkIndex + 1) % 10 === 0) {

                console.log(
                    `✅ Uploaded ${chunk.chunkIndex + 1}/${chunks.length} chunks\n`
                );
            }
        }

        console.log("\n🎉 All chunks processed successfully!");

    } catch (error) {

        console.error("❌ Ingestion Error:", error);

        throw error;
    }
}

ingestData();