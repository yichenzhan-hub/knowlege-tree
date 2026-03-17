"""Roadmap data access: create_roadmap."""
from backend.db import get_cursor


def create_roadmap(conn, user_id: str, title: str):
    """Insert a roadmap and return dict with id."""
    cursor = get_cursor(conn)
    cursor.execute(
        """
        INSERT INTO roadmaps (user_id, title)
        VALUES (%s, %s)
        RETURNING id;
        """,
        (user_id, title),
    )
    return cursor.fetchone()
