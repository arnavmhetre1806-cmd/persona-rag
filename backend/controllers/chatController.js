import chat from "../services/chatService.js";

async function chatController(req, res) {
    try {

        const {
            sessionId,
            persona,
            message
        } = req.body;

        // Validate request
        if (!sessionId || !persona || !message) {
            return res.status(400).json({
                success: false,
                message: "sessionId, persona and message are required."
            });
        }

        // Generate AI response
        const response = await chat(
            sessionId,
            message,
            persona
        );

        return res.status(200).json({
            success: true,
            response
        });

    } catch (error) {
        console.error("Chat Controller Error:", error);

        // Check if it's a Gemini API rate limit error (429)
        if (error.status === 429) {
            return res.status(429).json({
                success: false,
                message: "Gemini API rate limit exceeded. Please wait 15 seconds before sending another message."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
            stack: error.stack
        });
    }
}

export { chatController };