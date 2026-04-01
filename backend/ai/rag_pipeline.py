import os
from dotenv import load_dotenv
import faiss
import numpy as np
from groq import Groq   
from ai.embeddings import get_model

load_dotenv()


model = get_model()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
MODEL_NAME = "llama-3.3-70b-versatile" 

documents = [
    "Machine Learning is used for predictive modeling.",
    "Data Science involves statistics and data analysis.",
    "Cybersecurity protects systems from cyber attacks.",
    "Web Development includes frontend and backend technologies.",
    "Artificial Intelligence enables machines to mimic human intelligence."
]


doc_embeddings = model.encode(documents).astype("float32")

dimension = doc_embeddings.shape[1]
index = faiss.IndexFlatL2(dimension)

index.add(doc_embeddings)


def retrieve(query, top_k=3):
    query_embedding = model.encode([query]).astype("float32")

    distances, indices = index.search(query_embedding, top_k)

    results = [documents[i] for i in indices[0]]

    return results

def ask_llm(prompt):
    response = client.chat.completions.create(
        model=MODEL_NAME,
        messages=[
            {"role": "user", "content": prompt}
        ]
    )

    return response.choices[0].message.content


def rag_answer(query: str):
    context_docs = retrieve(query)

    context = "\n".join(context_docs)

    prompt = f"""
    Answer the question using the context below.

    Context:
    {context}

    Question:
    {query}
    """

    return ask_llm(prompt)