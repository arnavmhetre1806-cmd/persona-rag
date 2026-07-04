export default async function handler(req, res) {
  try {
    const { default: app } = await import("../src/index.js");
    return app(req, res);
  } catch (error) {
    console.error("Vercel Serverless Initialization Error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server initialization failed", 
      error: error.message,
      stack: error.stack 
    });
  }
}
