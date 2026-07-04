import fs from "fs/promises";
import crypto from "crypto";

const CHUNK_SIZE = 400;
const CHUNK_OVERLAP = 80;

async function chunkYoutube() {
    try {
        // Read normalized YouTube data
        const file = await fs.readFile(
            "./data/normalized/hitesh sir/youtube_en.json",
            "utf-8"
        );

        // Convert JSON string into JavaScript array
        const documents = JSON.parse(file);

        // Store all chunks
        const chunks = [];

        // Loop through every video
        for (const doc of documents) {

            // Split transcript into words
            const words = doc.text.split(" ");

            // Create chunks with overlap
            for (
                let i = 0;
                i < words.length;
                i += (CHUNK_SIZE - CHUNK_OVERLAP)
            ) {

                // Take 400 words
                const chunkWords = words.slice(
                    i,
                    i + CHUNK_SIZE
                );

                // Convert array back to text
                const chunkText = chunkWords.join(" ");

                // Create chunk object
                const chunk = {
                    chunkId: crypto.randomUUID(),

                    persona: doc.persona,
                    channel: doc.channel,
                    source: doc.source,
                    language: doc.language,

                    sourceId: doc.sourceId,
                    title: doc.title,

                    chunkIndex: chunks.length,

                    text: chunkText
                };

                chunks.push(chunk);
            }
        }

        console.log(`✅ Created ${chunks.length} chunks`);
        console.log(chunks[0]);

        // Create output folder
        await fs.mkdir(
            "./data/chunks/hitesh sir",
            {
                recursive: true,
            }
        );

        // Save chunked data
        await fs.writeFile(
            "./data/chunks/hitesh sir/youtube_en.json",
            JSON.stringify(chunks, null, 2)
        );

        console.log("✅ youtube_en.json created successfully!");

    } catch (error) {
        console.error(error);
    }
}

chunkYoutube();