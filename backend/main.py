from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from routers import roadmap, study_planner, research, projects
from ai.embeddings import get_model


# ✅ Lifespan handler (NEW WAY)
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup logic
    get_model()
    print("✅ Sentence Transformer Loaded")

    yield  # app runs here

    # Shutdown logic (optional)
    print("🛑 App shutting down")


app = FastAPI(lifespan=lifespan)

# Allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(roadmap.router)
app.include_router(study_planner.router)
app.include_router(research.router)
app.include_router(projects.router)

@app.get("/")
def home():
    return {"message": "AI Student OS Backend Running 🚀"}