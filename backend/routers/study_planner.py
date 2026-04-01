from fastapi import APIRouter
from pydantic import BaseModel
from ai.skill_matcher import match_skills
from ai.rag_pipeline import ask_llm

router = APIRouter()

class StudyInput(BaseModel):
    subject: str
    hours_per_day: int


@router.post("/study-plan")
def study_plan(data: StudyInput):

    # 🔹 Step 1: Understand subject (optional NLP)
    skill_result = match_skills(data.subject)
    skills = skill_result["top_skills"]

    # 🔹 Step 2: Create AI prompt
    prompt = f"""
    Create a personalized 7-day study plan.

    Subject: {data.subject}
    Study time per day: {data.hours_per_day} hours
    Related skills: {skills}

    Include:
    - Day-wise schedule
    - Topics to cover
    - Practice tasks

    Make it structured and easy to follow.
    """

    # 🔹 Step 3: Generate plan using Groq
    ai_response = ask_llm(prompt)

    return {
        "subject": data.subject,
        "hours_per_day": data.hours_per_day,
        "matched_skills": skills,
        "study_plan": ai_response
    }