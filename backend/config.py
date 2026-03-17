"""Settings from environment (DB_*, CORS origins, optional Gemini model name)."""
import os
from dotenv import load_dotenv

load_dotenv()


def get_db_host():
    return os.getenv("DB_HOST")


def get_db_name():
    return os.getenv("DB_NAME")


def get_db_user():
    return os.getenv("DB_USER")


def get_db_password():
    return os.getenv("DB_PASSWORD")


def get_db_port():
    return os.getenv("DB_PORT")


def get_cors_origins():
    return ["http://localhost:5173", "http://127.0.0.1:5173"]


def get_gemini_model():
    return os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
