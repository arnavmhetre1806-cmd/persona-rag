# 🧠 Persona AI Chat

A production-ready AI Persona Chat application that lets users have natural conversations with AI versions of popular Indian tech educators — **Hitesh Choudhary** and **Piyush Garg** — powered by Retrieval-Augmented Generation (RAG).

The system doesn't just answer questions. It answers them **in the exact voice, tone, vocabulary, and teaching style** of each creator, using their actual YouTube transcripts and tweets as a knowledge base.

---

## 🚀 Live Demo

| Service | URL |
|---|---|
| 🌐 **Frontend** | [https://frontend-one-dusky-75.vercel.app](https://frontend-one-dusky-75.vercel.app) |
| ⚙️ **Backend API** | [https://backend-orcin-pi-84.vercel.app/api/chat](https://backend-orcin-pi-84.vercel.app/api/chat) |

---

## ✨ Features

- 🎭 **Multi-Persona AI** — Switch between Hitesh Choudhary and Piyush Garg
- 🔍 **RAG Pipeline** — Retrieves relevant knowledge from their actual content before answering
- 🧬 **Deep Persona Matching** — Matches tone, vocabulary, rhythm, Hinglish style, and teaching approach
- 💬 **Conversation Memory** — Remembers the last 10 messages per session
- 🧹 **Context Cleaning** — Strips YouTube boilerplate (subscribe CTAs, intros, sign-offs) from retrieved chunks
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop with proper safe-area support
- ⚡ **Vercel Deployed** — Backend and frontend deployed independently on Vercel

---

## 🏗️ Tech Stack

### Backend
| Layer | Technology |
|---|---|
| Runtime | Node.js (ES Modules) |
| Framework | Express.js |
| AI Model | Google Gemini (gemini-flash-latest) |
| Vector DB | Qdrant Cloud |
| Embeddings | OpenRouter (jina-embeddings-v2) |
| Deployment | Vercel Serverless |

### Frontend
| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Animations | Framer Motion |
| Deployment | Vercel |

---

## 🔄 System Architecture

```
User Message
     │
     ▼
[Next.js Frontend]
     │  POST /api/chat  { sessionId, persona, message }
     ▼
[Express API — Chat Controller]
     │
     ▼
[Chat Service]
     │
     ├─ 1. Load Persona Profile (.txt file)
     ├─ 2. Generate Query Embedding (OpenRouter)
     ├─ 3. Semantic Search → Qdrant (Top 10 results)
     ├─ 4. Re-rank & Clean Context (strip boilerplate)
     ├─ 5. Retrieve last 10 messages from History Service
     ├─ 6. Build structured prompt (System + History + Context + Question)
     └─ 7. Call Gemini → stream persona response
              │
              ▼
     [Response returned to user]
```

---

## 🎯 Prompt Strategy

This is the core of the project. The system uses a **3-layer prompt architecture**:

### Layer 1 — System Instruction (Persona Brain)
Each persona has a detailed `.txt` profile stored in `backend/personas/`. These profiles are built from careful analysis of the creator's real content and contain:

- **Persona Summary** — Who they are, their philosophy, and teaching mindset
- **Sentence Length & Rhythm** — How long their sentences are, how they chain clauses
- **Vocabulary** — Exact Hinglish code-switching patterns (which words stay English, which go Hindi)
- **Tone & Humor** — Their specific emotional register (e.g. Hitesh is reflective/guru-like; Piyush is companionable/self-deprecating)
- **Recurring Phrases** — Their actual signature phrases and discourse markers (e.g. "bas itna hi hai", "ek kaam karte hain", "theek hai?")
- **Rhetorical Devices** — How they structure arguments (analogy → lesson, repetition-as-refrain, etc.)
- **Teaching Style** — Hook → Analogy → Demo → Takeaway structure
- **Strict Behavioral Rules** — Never use YouTube intros/outros, never say "According to the context", speak as if 1-on-1 mentoring

### Layer 2 — Retrieved Context (RAG)
Before calling the LLM, the system:
1. Converts the user's question into a vector embedding
2. Queries Qdrant for the **Top 10 most semantically similar chunks** from that persona's knowledge base
3. Strips YouTube boilerplate (subscribe CTAs, sign-offs, sponsor mentions) from the chunks
4. Injects the cleaned context into the user turn as `RETRIEVED CONTEXT:`

This means the AI answers from **real things the creator actually said**, not just from LLM hallucination.

### Layer 3 — Conversation History
The last 10 messages are formatted in Gemini's native `contents` array format (alternating `user` / `model` roles) and sent with every request, giving the AI full multi-turn awareness.

```
System Instruction (Persona Profile)
         +
[user]: RETRIEVED CONTEXT: ...  USER QUESTION: ...
[model]: first answer
[user]: RETRIEVED CONTEXT: ...  USER QUESTION: follow-up
[model]: second answer
...
```

---

## 🧠 Context Management

| Aspect | Detail |
|---|---|
| **Storage** | In-memory `Map` keyed by `sessionId` (server-side) |
| **Window Size** | Last **10 messages** per session (5 turns) |
| **Session ID** | Generated on the client and sent with every request |
| **Scope** | Per-persona: switching persona starts a fresh context |
| **Persistence** | Session-scoped only (resets on server cold start) |
| **Frontend** | Conversations stored in `localStorage` for UI persistence across refreshes |

> **Note:** Because the backend uses in-memory storage, chat history survives within a Vercel function instance but resets on cold starts. A future improvement is to migrate to Redis for persistent cross-request history.

---

## 💬 Sample Conversations

### Hitesh Choudhary — "Should I learn DSA or Web Dev?"

> **User:** bhai DSA pe focus karu ya Web Dev pe?
>
> **Hitesh:** Yehi to trap hai yaar — sirf ek cheez ke around personality mat banao. Eventually DSA bhi important lagega, network bhi, database bhi. Engineering wide subject hai, sab equally matter karta hai.
>
> I think, thoda soch samajh ke dekho. Jo log sirf "DSA only" ya "Dev only" ka gaana gaate hain, unka ek narrative hai — but sahi maayne mein dekha jaaye to dono ka apna time aata hai.
>
> Bas itni si baat hai.

---

### Hitesh Choudhary — "When should I start freelancing?"

> **User:** freelancing kab start karu?
>
> **Hitesh:** Dekho, actually ek common galti hoti hai — log sochte hain coding hi sab kuch hai. Client ko tech nahi aana chahiye, unka kaam business hai.
>
> Pehle business samjho. Apni skill itni solid karo ki client ko genuinely value mile. Tab freelancing naturally aayegi. Prematurely shuru karo toh disappointing experiences aate hain.
>
> Honestly, jab tumhara koi project live ho aur usne kisi ka problem solve kiya ho — tab ready ho. That's it.

---

### Piyush Garg — "What is an AI Agent?"

> **User:** AI aur AI Agent mein kya difference hai?
>
> **Piyush:** Alright, so dekho — AI basically ek dumb brain hai. Input do, output milta hai, bas. Problem yeh hai ki iske paas body nahi hai.
>
> Bolo "Twitter pe tweet post karo" — nahi kar payega, kyunki hands hi nahi hain. Theek hai?
>
> Ab isko tools de do — post tweet, get weather, search web. Toh yeh ban jaata hai agent. So agent = LLM + tools + instructions. Itna hi hai, ek kaam karte hain next concept pe chalte hain.

---

### Piyush Garg — "Why are LLM calls stateless?"

> **User:** LLM calls stateless kyu hoti hain?
>
> **Piyush:** So basically — maine LLM ko bola "mera naam Piyush hai", usne bola "nice to meet you." Second call mein pucha "what's my name" — usko pata hi nahi. Kyu? Har call independent hai, purani history carry nahi hoti. Theek hai?
>
> Iske liye session use karte hain. SDK jo history accumulate karta hai. Continue: true de do ya custom session ID rakho, purani context ke saath continue ho jaata hai. Dekhte hain kya hota hai jab hum actually implement karte hain.

---

## 📁 Project Structure

```
persona-project/
│
├── backend/
│   ├── config/
│   │   └── gemini.js              # Gemini client setup
│   ├── controllers/
│   │   └── chatController.js      # Request handler + error handling
│   ├── routes/
│   │   └── chatRoutes.js          # POST /api/chat route
│   ├── services/
│   │   ├── chatService.js         # Core RAG + Gemini pipeline
│   │   ├── searchService.js       # Qdrant semantic search
│   │   ├── embeddingService.js    # OpenRouter embedding generation
│   │   ├── historyService.js      # In-memory conversation store
│   │   └── ingestService.js       # Data ingestion into Qdrant
│   ├── personas/
│   │   ├── hitesh.txt             # Hitesh Choudhary persona profile
│   │   └── piyush.txt             # Piyush Garg persona profile
│   ├── data/
│   │   ├── raw data/              # Original scraped JSON files
│   │   ├── normalized/            # Cleaned & structured data
│   │   └── chunks/                # Final chunked data for ingestion
│   ├── scripts/
│   │   ├── normalizeYoutube.js    # Hindi transcript normalizer
│   │   ├── normalizeYoutubeEnglish.js
│   │   └── normalizeX.js          # Tweet normalizer
│   ├── src/
│   │   └── index.js               # Express server entry point
│   └── vercel.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx            # Landing page with persona cards
    │   │   └── chat/[personaId]/
    │   │       └── page.tsx        # Chat page (dynamic routing)
    │   ├── components/
    │   │   ├── chat/               # Chat UI components
    │   │   ├── landing/            # Landing page components
    │   │   └── ui/                 # Reusable UI primitives
    │   ├── hooks/
    │   │   ├── use-chat.ts         # Core chat state management hook
    │   │   └── use-local-storage.ts
    │   ├── services/
    │   │   └── chat.ts             # API call to backend
    │   ├── constants/
    │   │   └── personas.ts         # Persona metadata (name, slug, avatar)
    │   └── types/
    │       └── index.ts
    └── package.json
```

---

## 🔌 API Reference

### `POST /api/chat`

**Request Body:**
```json
{
  "sessionId": "user-abc-123",
  "persona": "hitesh",
  "message": "How should I learn JavaScript?"
}
```

**Success Response:**
```json
{
  "success": true,
  "response": "Dekho, honestly bolu to..."
}
```

**Error Responses:**
```json
{ "success": false, "message": "sessionId, persona and message are required." }   // 400
{ "success": false, "message": "Gemini API rate limit exceeded. Please wait 15 seconds." }  // 429
{ "success": false, "message": "Internal Server Error" }  // 500
```

---

## ⚙️ Local Setup

### Prerequisites
- Node.js 18+
- Qdrant Cloud account
- Google AI Studio API Key (Gemini)
- OpenRouter API Key (Embeddings)

### Backend
```bash
cd backend
npm install

# Create .env
cp .env.example .env
# Fill in: GEMINI_API_KEY, OPENROUTER_API_KEY, QDRANT_URL, QDRANT_API_KEY

npm run dev
```

### Frontend
```bash
cd frontend
npm install

# Create .env.local
echo "NEXT_PUBLIC_API_URL=http://localhost:3001" > .env.local

npm run dev
```

---

## 🗺️ Roadmap

- [x] YouTube transcript scraping & normalization
- [x] Tweet scraping & normalization
- [x] Chunking pipeline (Hindi + English)
- [x] Embedding generation (OpenRouter)
- [x] Qdrant vector ingestion & semantic search
- [x] Persona profile engineering (tone, vocabulary, rhythm)
- [x] RAG + Gemini chat pipeline
- [x] Conversation history (sliding window)
- [x] Context boilerplate cleaning
- [x] Express REST API with error handling
- [x] Next.js frontend with animations
- [x] Mobile responsive design (100dvh + safe-area)
- [x] Vercel deployment (backend + frontend)
- [ ] Streaming responses (SSE)
- [ ] Redis for persistent conversation history
- [ ] Authentication & rate limiting per user
- [ ] More personas
- [ ] Evaluation pipeline (response quality scoring)

---

## 👤 Author

**Arnav**

Built as a GenAI engineering project to explore Retrieval-Augmented Generation, vector databases, semantic search, and persona-based conversational AI.
