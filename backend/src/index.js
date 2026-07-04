import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import chatRoutes from "../routes/chatRoutes.js";

dotenv.config();

const app = express();

// Enable CORS for the frontend on port 3001
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "OPTIONS"]
}));

app.use(express.json());

app.get("/", (req,res)=>{
    res.json({
        success: true,
        message: "Persona AI Backend is Running 🚀"
    });
});

app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 3000;

if (process.env.NODE_ENV !== "production") {
    app.listen(PORT,()=>{
         console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
}

export default app;
