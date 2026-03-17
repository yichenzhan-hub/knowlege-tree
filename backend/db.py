"""Database connection helper and optional FastAPI dependency."""
import psycopg2
from psycopg2.extras import RealDictCursor
from fastapi import HTTPException

from backend import config


def get_db_connection():
    """Return a new DB connection. Caller must close it."""
    try:
        conn = psycopg2.connect(
            host=config.get_db_host(),
            database=config.get_db_name(),
            user=config.get_db_user(),
            password=config.get_db_password(),
            port=config.get_db_port(),
        )
        return conn
    except Exception as e:
        print(f"Database connection error: {e}")
        raise HTTPException(status_code=500, detail="Database connection failed")


def get_cursor(conn):
    """Return a RealDictCursor for the connection."""
    return conn.cursor(cursor_factory=RealDictCursor)
