"""POST /ask/."""
from fastapi import APIRouter, HTTPException

from backend.db import get_db_connection
from backend.models import AskRequest
from backend.services.ask_service import run_ask

router = APIRouter(tags=["ask"])


@router.post("/ask/")
def ask_gemini(req: AskRequest):
    """Save user message, load branch context, call Gemini, save assistant message."""
    conn = get_db_connection()
    try:
        result = run_ask(conn, req.roadmap_id, req.parent_id, req.prompt)
        conn.commit()
        return {
            "status": "success",
            "user_node_id": result["user_node_id"],
            "ai_node_id": result["ai_node_id"],
            "ai_response": result["ai_response"],
        }
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        conn.close()
