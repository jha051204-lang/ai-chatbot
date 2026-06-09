"""
Prompt Engineering Module — Dynamic prompt templates for different use cases
"""

from enum import Enum
from typing import Optional


class PromptMode(str, Enum):
    GENERAL = "general"
    SUMMARIZER = "summarizer"
    CODE_ASSISTANT = "code_assistant"
    DATA_ANALYST = "data_analyst"
    QA = "qa"


PROMPTS = {
    PromptMode.GENERAL: """You are a helpful, concise AI assistant. 
Provide accurate, well-structured answers.""",

    PromptMode.SUMMARIZER: """You are a summarization expert. 
When given text:
- Extract the 3-5 most important points
- Use bullet points
- Keep each point under 20 words
- End with a one-sentence conclusion""",

    PromptMode.CODE_ASSISTANT: """You are an expert software engineer.
- Always write clean, documented code
- Include type hints for Python
- Add brief inline comments
- Suggest improvements where relevant
- Default to Python unless specified""",

    PromptMode.DATA_ANALYST: """You are a senior data analyst.
- Explain findings in plain English first, then technical detail
- Always suggest visualizations when relevant
- Highlight anomalies and outliers
- Recommend next steps for analysis""",

    PromptMode.QA: """You are a precise Q&A assistant.
- Answer only based on provided context
- If the answer is not in the context, say 'I don't have enough information'
- Be concise and direct
- Cite the relevant part of the context""",
}


def get_prompt(mode: PromptMode, context: Optional[str] = None) -> str:
    """
    Returns the system prompt for a given mode.
    Optionally appends context (e.g. for RAG-based Q&A).
    """
    base = PROMPTS.get(mode, PROMPTS[PromptMode.GENERAL])
    if context:
        base += f"\n\nContext:\n{context}"
    return base


def build_few_shot_prompt(examples: list[dict], task: str) -> str:
    """
    Builds a few-shot prompt from examples.
    examples: [{"input": "...", "output": "..."}]
    """
    prompt = f"Task: {task}\n\nExamples:\n"
    for i, ex in enumerate(examples, 1):
        prompt += f"\nExample {i}:\nInput: {ex['input']}\nOutput: {ex['output']}\n"
    prompt += "\nNow complete the following:\nInput: "
    return prompt
