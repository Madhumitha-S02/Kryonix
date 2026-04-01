from fastapi import APIRouter
from pydantic import BaseModel
from ai.skill_matcher import match_skills
from ai.rag_pipeline import ask_llm
import json

router = APIRouter()

class ProjectInput(BaseModel):
    domain: str


@router.post("/generate-project")
def generate_project(data: ProjectInput):

    # 🔹 Step 1: Skill matching
    skill_result = match_skills(data.domain)
    skills = skill_result["top_skills"]

    # 🔹 Step 2: STRICT JSON prompt
    prompt = f"""
    You are an API.

    ONLY return valid JSON.
    NO explanation.
    NO extra text.

    Format:
    {{
      "project": "Project Title",
      "dataset": "Dataset Name",
      "tech_stack": ["Tech1", "Tech2", "Tech3"]
    }}

    Domain: {data.domain}
    Skills: {skills}
    """

    # 🔹 Step 3: LLM call
    ai_response = ask_llm(prompt)

    print("RAW LLM RESPONSE 👉", ai_response)

    # 🔹 Step 4: Parse safely
    try:
        result = json.loads(ai_response)
    except:
        # fallback if LLM fails
        result = {
            "project": f"{data.domain} AI System",
            "dataset": "Not specified",
            "tech_stack": ["Python", "FastAPI", "React"]
        }

    return result