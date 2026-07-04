# Persona AI Chat

A production-ready AI Persona Chat application that lets users interact with AI versions of popular tech educators using Retrieval-Augmented Generation (RAG).

The system combines semantic search with persona-specific prompting so responses match both the knowledge and communication style of each creator.

---

## Demo

✅ **Frontend is Live!**
Experience the chat app here: [https://frontend-one-dusky-75.vercel.app](https://frontend-one-dusky-75.vercel.app)

✅ **Backend API is Live!**
API Endpoint: [https://backend-orcin-pi-84.vercel.app/api/chat](https://backend-orcin-pi-84.vercel.app/api/chat)

---

## Features

- AI Persona Chat
- Multiple Personas
  - Hitesh Choudhary
  - Piyush Garg
- Retrieval-Augmented Generation (RAG)
- Semantic Search using Qdrant
- Gemini 2.5 Flash
- Conversation History
- Persona-specific Prompting
- Express REST API
- Modular Backend Architecture

---

## Tech Stack

### Backend

- Node.js
- Express.js
- Gemini 2.5 Flash
- Qdrant Vector Database
- OpenRouter Embeddings
- JavaScript (ES Modules)

### AI Pipeline

- Data Collection
- Data Normalization
- Chunking
- Embedding Generation
- Vector Storage
- Semantic Retrieval
- Persona Prompting
- Response Generation

---

## Architecture

```text
Frontend
      │
      ▼
Express API
      │
      ▼
Chat Controller
      │
      ▼
Chat Service
      │
      ├── Load Persona
      ├── Load Conversation History
      ├── Generate Query Embedding
      ├── Search Qdrant
      ├── Build Prompt
      └── Gemini 2.5 Flash
      │
      ▼
AI Response
```

---

## Project Structure

```text
backend/
├── config/
├── controllers/
├── routes/
├── services/
├── personas/
├── data/
├── src/
│   └── index.js
└── package.json

frontend/
├── src/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   └── services/
└── package.json
```

---

## AI Workflow

```
User Question
↓
Generate Embedding
↓
Semantic Search
↓
Retrieve Relevant Chunks
↓
Load Persona
↓
Build Prompt
↓
Gemini
↓
Persona Response
```

---

## Supported Personas

### Hitesh Choudhary

- Hinglish communication
- Teaching-first approach
- Beginner friendly
- Practical analogies

### Piyush Garg

- Backend focused
- Concise explanations
- System Design mindset
- Practical engineering advice

---

## API

### POST `/api/chat`

Request

```json
{
    "sessionId":"user-1",
    "persona":"hitesh",
    "message":"How should I learn JavaScript?"
}
```

Response

```json
{
    "success": true,
    "response": "..."
}
```

---

## Environment Variables

Create a `.env` in the `backend/` directory:

```env
GEMINI_API_KEY=
OPENROUTER_API_KEY=
QDRANT_URL=
QDRANT_API_KEY=
```

For the frontend, create a `.env.local` in the `frontend/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

---

## Installation

```bash
git clone <repo-url>
```

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

---

## Roadmap

- [x] Data Collection
- [x] Chunking Pipeline
- [x] Embedding Pipeline
- [x] Qdrant Integration
- [x] Semantic Search
- [x] Persona Prompting
- [x] Conversation History
- [x] Express Backend
- [x] React Frontend
- [x] Deployment (Vercel)
- [ ] Streaming Responses
- [ ] Authentication

---

## Future Improvements

- Better Retrieval Ranking
- Hybrid Search
- Streaming Responses
- Redis Conversation Store
- Authentication
- Multi-language Personas
- Voice Support
- Evaluation Pipeline

---

## Author

Arnav

Built as a GenAI engineering project to explore Retrieval-Augmented Generation, semantic search, and persona-based conversational AI.
