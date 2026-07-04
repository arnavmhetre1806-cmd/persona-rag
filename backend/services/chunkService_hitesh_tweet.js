import fs from "fs/promises";
import crypto from "crypto";

const CHUNK_SIZE = 400;

async function chunkTweets() {
    try {
        // Read normalized tweets
        const file = await fs.readFile(
            "./data/normalized/hitesh sir/tweets.json",
            "utf-8"
        );

        const tweets = JSON.parse(file);

        const chunks = [];

        let currentChunk = [];
        let currentWordCount = 0;
        let chunkIndex = 0;

        for (const tweet of tweets) {

            const tweetWords = tweet.text.split(" ");

            // If adding this tweet exceeds chunk size,
            // save the current chunk first.
            if (
                currentWordCount + tweetWords.length > CHUNK_SIZE &&
                currentChunk.length > 0
            ) {

                const firstTweet = currentChunk[0];

                chunks.push({
                    chunkId: crypto.randomUUID(),

                    persona: firstTweet.persona,
                    source: "x",
                    language: firstTweet.language,

                    chunkIndex,

                    tweets: currentChunk.length,

                    text: currentChunk
                        .map(t => t.text)
                        .join("\n\n")
                });

                chunkIndex++;

                currentChunk = [];
                currentWordCount = 0;
            }

            currentChunk.push(tweet);
            currentWordCount += tweetWords.length;
        }

        // Save the last chunk
        if (currentChunk.length > 0) {

            const firstTweet = currentChunk[0];

            chunks.push({
                chunkId: crypto.randomUUID(),

                persona: firstTweet.persona,
                source: "x",
                language: firstTweet.language,

                chunkIndex,

                tweets: currentChunk.length,

                text: currentChunk
                    .map(t => t.text)
                    .join("\n\n")
            });
        }

        console.log(`✅ Created ${chunks.length} tweet chunks`);

        console.log(chunks[0]);

        await fs.mkdir(
            "./data/chunks/hitesh sir",
            {
                recursive: true,
            }
        );

        await fs.writeFile(
            "./data/chunks/hitesh sir/tweets.json",
            JSON.stringify(chunks, null, 2)
        );

        console.log("✅ tweets.json created successfully!");

    } catch (error) {
        console.error(error);
    }
}

chunkTweets();