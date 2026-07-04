import qdrant from "../config/qdrant.js";

const COLLECTION_NAME = "persona_documents";

async function createPayloadIndex() {
    try {

        await qdrant.createPayloadIndex(
            COLLECTION_NAME,
            {
                field_name: "persona",
                field_schema: "keyword",
            }
        );

        console.log("✅ Persona payload index created!");

    } catch (error) {

        console.error(error);

    }
}

createPayloadIndex();