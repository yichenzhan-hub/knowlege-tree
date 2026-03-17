"""Pydantic request/response schemas. No DB or HTTP here."""
from pydantic import BaseModel
from typing import Optional


class NodeCreate(BaseModel):
    roadmap_id: str
    parent_id: Optional[str] = None
    role: str
    content: str


class AskRequest(BaseModel):
    roadmap_id: str
    parent_id: Optional[str] = None
    prompt: str


class RoadmapCreate(BaseModel):
    user_id: str
    title: str
