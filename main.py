"""
AI Chatbot System — Multi-turn conversational AI with OpenAI GPT-4o
Author: Sumit Jha
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import openai
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="AI Chatbot API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = openai.OpenAI(
    base_url="http://localhost:11434/v1",
    api_key="ollama"  # Ollama doesn't require a key, but the client needs a non-empty string
)

# In-memory session store (use Redis for production)
sessions: dict = {}

SYSTEM_PROMPT = """You are a helpful, concise AI assistant. 
Provide accurate, well-structured answers. 
When asked to summarize, be brief and bullet-pointed.
When writing code, always include comments."""


class Message(BaseModel):
    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    session_id: str
    message: str
    system_prompt: Optional[str] = None


class ChatResponse(BaseModel):
    session_id: str
    reply: str
    history: List[Message]
    total_tokens: int


@app.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    """
    Multi-turn chat endpoint. Maintains conversation history per session_id.
    """
    if req.session_id not in sessions:
        sessions[req.session_id] = []

    history = sessions[req.session_id]
    history.append({"role": "user", "content": req.message})

    try:
        response = client.chat.completions.create(
            model="llama3",
            messages=[
                {"role": "system", "content": req.system_prompt or SYSTEM_PROMPT},
                *history
            ],
            max_tokens=1000,
            temperature=0.7,
        )
        reply = response.choices[0].message.content
        total_tokens = response.usage.total_tokens

        history.append({"role": "assistant", "content": reply})
        sessions[req.session_id] = history

        return ChatResponse(
            session_id=req.session_id,
            reply=reply,
            history=[Message(**m) for m in history],
            total_tokens=total_tokens,
        )
    except openai.OpenAIError as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/session/{session_id}")
async def clear_session(session_id: str):
    """Clear conversation history for a session."""
    sessions.pop(session_id, None)
    return {"message": f"Session {session_id} cleared."}


@app.get("/session/{session_id}/history")
async def get_history(session_id: str):
    """Retrieve full conversation history."""
    return {"history": sessions.get(session_id, [])}


@app.get("/health")
async def health():
    return {"status": "ok", "model": "llama3"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
