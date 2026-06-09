# Project Summary: AI Chatbot System

## 📌 Overview
The **AI Chatbot System** is a production-grade, multi-turn conversational AI application. It leverages the **OpenAI GPT-4o** model and is built with a high-performance **FastAPI** backend. The system is designed to maintain session-based memory and utilize advanced prompt engineering techniques to provide specialized AI personas (modes) for different use cases.

## 🛠️ Tech Stack
- **LLM:** OpenAI GPT-4o
- **Backend:** FastAPI + Uvicorn
- **Data Validation:** Pydantic v2
- **Containerization:** Docker
- **Environment Management:** python-dotenv

## 🚀 Key Features
- **Multi-turn Conversations:** Maintains session history per user, allowing the AI to remember previous interactions within a session.
- **Dynamic Prompt Engineering:** A dedicated `PromptEngine` providing specialized system prompts for:
  - `General`: Balanced, helpful AI assistant.
  - `Summarizer`: Expert in extracting key points with bulleted lists.
  - `Code Assistant`: Professional software engineer focusing on clean, documented code.
  - `Data Analyst`: Senior analyst specializing in plain-English findings and visualization suggestions.
  - `QA`: Precise assistant that answers strictly based on provided context.
- **Few-Shot Prompting:** Capability to build prompts with examples to guide the AI for domain-specific tasks.
- **Session Management:** Support for creating, retrieving, and clearing conversation histories.
- **Token Tracking:** Monitors usage per conversation to help manage API costs.

## 🏗️ Architecture
The system follows a clean, modular architecture:
1. **API Layer (FastAPI):** Handles incoming REST requests, validates input via Pydantic, and manages routing.
2. **Session Manager:** Currently implements an in-memory store (dictionary) to track conversation history by `session_id`.
3. **Prompt Engine:** A utility module that generates system prompts based on the selected mode and optional context.
4. **LLM Integration:** Communicates with OpenAI's API using the `openai` Python library to generate responses.

## 📡 API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/chat` | Sends a message and receives a response (supports custom system prompts). |
| `GET` | `/session/{id}/history` | Retrieves the full history of a specific conversation session. |
| `DELETE` | `/session/{id}` | Clears all history associated with a session. |
| `GET` | `/health` | Health check endpoint to verify API and model status. |

## 📅 Future Roadmap
- [ ] **Persistent Storage:** Migrate in-memory session storage to **Redis** for scalability and persistence.
- [ ] **RAG Integration:** Implement Retrieval-Augmented Generation using a vector store (e.g., **FAISS**) to allow the AI to query external documents.
- [ ] **Streaming:** Implement Server-Sent Events (SSE) for real-time token streaming.
- [ ] **Security:** Add **JWT-based authentication** and rate limiting per user.
