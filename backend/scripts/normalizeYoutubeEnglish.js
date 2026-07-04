import fs from "fs/promises";

async function normalizeYT() {
    try {
        const file = await fs.readFile(
            "./raw data/hitesh sir/youtube/hitesh-choudhary.json",
            "utf-8"
        );

        const data = JSON.parse(file);

        const normalizedVideos = [];

        for (const video of data.videos) {
            const normalized = {
                persona: "hitesh",
                source: "youtube",
                Language:"en",
                sourceId: video.video_id,
                title: video.title,
                tag: video.tag,
                url: video.url,
                text: video.transcript
            };

            normalizedVideos.push(normalized);
        }

        console.log(`✅ Normalized ${normalizedVideos.length} videos`);

        console.log(normalizedVideos[0]);

        await fs.mkdir("./data/normalized/hitesh sir", {
            recursive: true,
        });

        await fs.writeFile(
            "./data/normalized/hitesh sir/youtube_en.json",
            JSON.stringify(normalizedVideos, null, 2)
        );

        console.log("✅ youtube.json created successfully!");

    } catch (error) {
        console.error(error);
    }
}

normalizeYT();