import search from "./searchService.js";

async function main() {
    const results = await search(
        "How should I learn JavaScript?",
        "hitesh"
    );

    for (const result of results) {
        console.log("----------------------------------------");
        console.log("Score :", result.score);
        console.log("Persona :", result.payload.persona);
        console.log("Source :", result.payload.source);
        console.log("Title :", result.payload.title || "N/A");
        console.log("Chunk :", result.payload.chunkIndex);
        console.log(
            "Text :",
            result.payload.text.slice(0, 200),
            "..."
        );
        console.log("----------------------------------------\n");
    }
}

main();