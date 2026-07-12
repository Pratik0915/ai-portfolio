from fastapi import APIRouter
from pydantic import BaseModel

from app.services.knowledge_base import search_local
from app.services.groq_service import ask_groq

router = APIRouter()


class ChatRequest(BaseModel):
    question: str


@router.post("/chat")
def chat(request: ChatRequest):

    local_answer = search_local(request.question)

    if local_answer:
        return {
            "source": "knowledge_base",
            "answer": local_answer
        }

    answer = ask_groq(request.question)

    return {
        "source": "groq",
        "answer": answer
    }