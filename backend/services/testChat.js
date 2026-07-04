import chat from "./chatService.js";

async function main() {

    const response = await chat(
        "how are you",
        "hitesh"
    );

    console.log("\n🤖 AI Response:\n");
    console.log(response);

}

main();