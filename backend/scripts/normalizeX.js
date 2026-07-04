import fs from "fs/promises";

async function normalizeX() {
    try {
        const file = await fs.readFile(
            "./raw data/piyush sir/x/tweets.json",
            "utf-8"
        );

        const data = JSON.parse(file);

        const normalizedTweets = [];

        for (const tweet of data) {
            const normalized = {
                persona: "piyush",
                source: "x",
                language: "en",

                sourceId: tweet.id,

                conversationId: tweet.conversation_id,

                 url: tweet.url,

                publishedAt: tweet.created_at,

                isReply: tweet.is_reply,

                text: tweet.text
            };

            normalizedTweets.push(normalized);
        }

        console.log(`✅ Normalized ${normalizedTweets.length} tweets`);

        console.log(normalizedTweets[0]);

        await fs.mkdir("./data/normalized/piyush sir", {
            recursive: true,
        });

        await fs.writeFile(
            "./data/normalized/piyush sir/tweets.json",
            JSON.stringify(normalizedTweets, null, 2)
        );

        console.log("✅ X.json created successfully!");

    } catch (error) {
        console.error(error);
    }
}

normalizeX();