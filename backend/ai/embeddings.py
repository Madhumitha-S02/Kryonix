from sentence_transformers import SentenceTransformer

# Global variable (singleton)
_model = None

def get_model():
    global _model
    if _model is None:
        print("🔄 Loading Sentence Transformer model (only once)...")
        _model = SentenceTransformer(
            "all-MiniLM-L6-v2",
            cache_folder="./models"  # saves locally in project
        )
    return _model


def get_embedding(text: str):
    model = get_model()
    return model.encode(text)


def get_embeddings(texts: list):
    model = get_model()
    return model.encode(texts)