import logging
import json
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.schemas.candidate import Candidate
from app.prompts.system_prompts import build_system_prompt
from app.services.llm_service import generate_response

app = FastAPI(
    title="AI Portfolio Assistant",
    description="An AI-powered representative of a software engineer.",
    version="1.0.0"
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

# Load candidate information

BASE_DIR = Path(__file__).resolve().parents[1]
CANDIDATE_PATH = BASE_DIR / "data" / "candidate.json"

with open(CANDIDATE_PATH, "r", encoding="utf-8") as file:
    candidate_data = json.load(file)

candidate = Candidate.model_validate(candidate_data)

candidate_context = candidate.model_dump_json(indent=2)

# Request and response model

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)

class ChatResponse(BaseModel):
    response: str

# API endpoints

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    try:
        system_prompt = build_system_prompt(candidate_context)

        answer = generate_response(
            system_prompt=system_prompt,
            user_message=request.message
        )

        return ChatResponse(response=answer)

    except Exception:
        logger.exception("Error while generating chat response")
        raise HTTPException(
            status_code=502,
            detail="Unable to generate a response. Please try again."
        )