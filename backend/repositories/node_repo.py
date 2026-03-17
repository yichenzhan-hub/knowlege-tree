"""Node data access: insert_node, get_branch_context (raw SQL)."""
from backend.db import get_cursor

BRANCH_CONTEXT_QUERY = """
    WITH RECURSIVE context_path AS (
        SELECT id, parent_id, role, content, 0 as depth
        FROM nodes
        WHERE id = %s

        UNION ALL

        SELECT n.id, n.parent_id, n.role, n.content, cp.depth + 1
        FROM nodes n
        INNER JOIN context_path cp ON n.id = cp.parent_id
    )
    SELECT role, content
    FROM context_path
    ORDER BY depth DESC;
"""


def insert_node(conn, roadmap_id: str, parent_id, role: str, content: str):
    """Insert a node and return dict with id, created_at."""
    cursor = get_cursor(conn)
    cursor.execute(
        """
        INSERT INTO nodes (roadmap_id, parent_id, role, content)
        VALUES (%s, %s, %s, %s)
        RETURNING id, created_at;
        """,
        (roadmap_id, parent_id, role, content),
    )
    return cursor.fetchone()


def get_branch_context(conn, node_id: str):
    """Return list of dicts {role, content} for the branch from root to node_id."""
    cursor = get_cursor(conn)
    cursor.execute(BRANCH_CONTEXT_QUERY, (node_id,))
    return cursor.fetchall()
