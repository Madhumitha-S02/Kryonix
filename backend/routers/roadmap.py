from fastapi import APIRouter
from pydantic import BaseModel
from ai.skill_matcher import match_skills
from ai.rag_pipeline import ask_llm

router = APIRouter()

class RoadmapInput(BaseModel):
    goal: str
    level: str


@router.post("/generate-roadmap")
def generate_roadmap(data: RoadmapInput):

    # 🔹 Step 1: Understand user goal using NLP
    skill_result = match_skills(data.goal)
    skills = skill_result["top_skills"]

    # 🔹 Step 2: Create AI prompt
    prompt = f"""
    A student wants to become: {data.goal}
    Current level: {data.level}

    Identified relevant skills: {skills}

    Generate a detailed 6-month learning roadmap.
    Include:
    - Month-wise plan
    - Skills to learn
    - Projects to build

    Keep it structured and clear.
    """

    # 🔹 Step 3: Generate roadmap using LLM (Groq)
    ai_response = ask_llm(prompt)

    return {
        "goal": data.goal,
        "level": data.level,
        "matched_skills": skills,
        "roadmap": ai_response
    }