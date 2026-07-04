import {QdrantClient} from "@qdrant/js-client-rest";
import dotenv from "dotenv";
dotenv.config()

const qdrant= new QdrantClient({
    apiKey:process.env.QDRANT_API_KEY,
    url: process.env.QDRANT_URL
});

export default qdrant;

