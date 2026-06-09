# 🤖 AI Chatbot System

A production-grade, multi-turn conversational AI chatbot built with **OpenAI GPT-4o**, **FastAPI**, and advanced **prompt engineering** techniques.

## 🚀 Features

- **Multi-turn conversations** — maintains full session history per user
- **Dynamic prompt engineering** — 5 specialized modes (General, Summarizer, Code Assistant, Data Analyst, Q&A)
- **Few-shot prompting** — inject examples for domain-specific tasks
- **FastAPI backend** — async REST API with auto-generated Swagger docs
- **Session management** — per-session conversation memory (Redis-ready)
- **Token tracking** — monitors usage per conversation

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| LLM | OpenAI GPT-4o |
| Backend | FastAPI + Uvicorn |
| Validation | Pydantic v2 |
| Prompt Layer | Custom PromptEngine |
| Deployment | Docker |

## 📦 Installation

```bash
git clone https://github.com/sumitjha/ai-chatbot-system.git
cd ai-chatbot-system

python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

pip install -r requirements.txt
```

## ⚙️ Configuration

Create a `.env` file:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

## ▶️ Run

```bash
uvicorn main:app --reload
```

Visit `http://localhost:8000/docs` for the interactive Swagger UI.

## 🐳 Docker

```bash
docker build -t ai-chatbot .
docker run -p 8000:8000 --env-file .env ai-chatbot
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/chat` | Send a message, get a response |
| `GET` | `/session/{id}/history` | Get conversation history |
| `DELETE` | `/session/{id}` | Clear session |
| `GET` | `/health` | Health check |

## 💬 Example Request

```bash
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "user_123",
    "message": "Explain RAG pipelines in simple terms"
  }'
```

## 📊 Architecture

```
User Request
     │
     ▼
FastAPI Router
     │
     ▼
Session Manager ──► In-Memory Store (Redis in prod)
     │
     ▼
Prompt Engine ──► Dynamic system prompt selection
     │
     ▼
OpenAI GPT-4o ──► Response
     │
     ▼
JSON Response + Updated History
```

## 🔮 Future Improvements

- [ ] Redis for persistent session storage
- [ ] RAG integration with FAISS vector store
- [ ] Streaming responses via Server-Sent Events
- [ ] Rate limiting per user
- [ ] Authentication via JWT

## 👤 Author

**Sumit Jha** — [LinkedIn](https://linkedin.com/in/sumitjha) | [GitHub](https://github.com/sumitjha)
