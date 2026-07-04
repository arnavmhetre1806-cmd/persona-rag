import fs from "fs/promises";

async function normalizeYT() {
    try {
        const file = await fs.readFile(
            "./raw data/piyush sir/youtube/videos.json",
            "utf-8"
        );

        const data = JSON.parse(file);

        const normalizedVideos = [];

        for (const video of data.videos) {
            const normalized = {
                persona: "piyush",
                channel: "Piyush Garg",
                source: "youtube",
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

        await fs.mkdir("./data/normalized/piyush sir", {
            recursive: true,
        });

        await fs.writeFile(
            "./data/normalized/piyush sir/youtube.json",
            JSON.stringify(normalizedVideos, null, 2)
        );

        console.log("✅ youtube.json created successfully!");

    } catch (error) {
        console.error(error);
    }
}

normalizeYT();