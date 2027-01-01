from pydantic import BaseModel, Field
from typing import Optional

class Personal_Info(BaseModel):
    name: str
    location: str
    email: str
    phone: str
    social_links: dict[str, Optional[str]]

class Education(BaseModel):
    degree: str
    field: str
    institution: str
    graduation_date: str
    gpa: float
    gpa_scale: float
    location: str

class TechnicalSkills(BaseModel):
    programming_languages: list[str]
    frontend: list[str]
    apis_and_performance: list[str]
    tools: list[str]
    computer_science: list[str]

class Experience(BaseModel):
    company: str
    role: str
    employment_type: str
    start_date: str
    end_date: str
    location: str
    responsibilities: list[str]
    impact: list[str] = Field(default_factory=list)
    technologies: list[str]


class Project(BaseModel):
    name: str
    category: str
    description: str
    technologies: list[str]
    live_url: Optional[str] = None
    github_url: Optional[str] = None
    publication: Optional[str] = None
    publication_url: Optional[str] = None


class Certification(BaseModel):
    name: str
    issuer: str

class Candidate(BaseModel):
    personal_info: Personal_Info
    professional_summary: str
    education: list[Education]
    technical_skills: TechnicalSkills
    work_experience: list[Experience]
    projects: list[Project]
    achievements: list[str]
    certifications: list[Certification]


