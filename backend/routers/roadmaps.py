"""POST /roadmaps/."""
from fastapi import APIRouter, HTTPException

from backend.db import get_db_connection
from backend.models import RoadmapCreate
from backend.repositories import roadmap_repo

router = APIRouter(tags=["roadmaps"])


@router.post("/roadmaps/")
def create_roadmap(req: RoadmapCreate):
    """Creates a new learning session (roadmap) so we can attach nodes to it."""
    conn = get_db_connection()
    try:
        new_roadmap = roadmap_repo.create_roadmap(conn, req.user_id, req.title)
        conn.commit()
        return {"status": "success", "roadmap_id": new_roadmap["id"]}
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        conn.close()
