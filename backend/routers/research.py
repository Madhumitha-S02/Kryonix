from fastapi import APIRouter
from pydantic import BaseModel
from ai.rag_pipeline import rag_answer

router = APIRouter()

class ResearchInput(BaseModel):
    question: str


@router.post("/research")
def research(data: ResearchInput):

    # 🔹 Call RAG pipeline
    answer = rag_answer(data.question)

    return {
        "question": data.question,
        "answer": answer
    }