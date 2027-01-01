import json
from pathlib import Path

from app.schemas.candidate import Candidate

BASE_DIR = Path(__file__).resolve().parent

candidate_path = BASE_DIR / "data" / "candidate.json"

with open(candidate_path, "r", encoding="utf-8") as file:
    candidate_data = json.load(file)

candidate = Candidate.model_validate(candidate_data)

print("Candidate JSON validated successfully!")
print(candidate.personal_info.name)