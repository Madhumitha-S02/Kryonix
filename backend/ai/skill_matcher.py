from sentence_transformers import util
from ai.embeddings import get_model

# Load shared model
model = get_model()

# Your skill database
skills_db = [
    "Machine Learning",
    "Data Science",
    "Web Development",
    "Mobile App Development",
    "Cybersecurity",
    "Cloud Computing",
    "Artificial Intelligence",
    "Blockchain",
]

# Precompute embeddings ONCE
skill_embeddings = model.encode(skills_db, convert_to_tensor=True)


def match_skills(user_input: str):
    user_embedding = model.encode(user_input, convert_to_tensor=True)

    scores = util.cos_sim(user_embedding, skill_embeddings)

    # Top 3 matches
    top_indices = scores[0].topk(3).indices

    top_skills = [skills_db[i] for i in top_indices]

    return {
        "top_skills": top_skills
    }