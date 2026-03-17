"""POST /nodes/, GET /branch/{node_id}."""
from fastapi import APIRouter, HTTPException

from backend.db import get_db_connection
from backend.models import NodeCreate
from backend.repositories import node_repo

router = APIRouter(tags=["nodes"])


@router.post("/nodes/")
def create_node(node: NodeCreate):
    """Saves a new chat message (node) to the database."""
    conn = get_db_connection()
    try:
        new_node = node_repo.insert_node(
            conn, node.roadmap_id, node.parent_id, node.role, node.content
        )
        conn.commit()
        return {"status": "success", "data": new_node}
    except Exception as e:
        conn.rollback()
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        conn.close()


@router.get("/branch/{node_id}")
def get_branch_context(node_id: str):
    """Return branch context (path from root to node) for the given node."""
    conn = get_db_connection()
    try:
        branch_history = node_repo.get_branch_context(conn, node_id)
        if not branch_history:
            raise HTTPException(status_code=404, detail="Node not found")
        return {"status": "success", "context": branch_history}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    finally:
        conn.close()
