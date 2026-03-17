"""Thin wrapper: history + new message -> genai generate_content -> text."""
from google import genai

from backend import config


def build_gemini_contents(branch_history):
    """Convert branch_history (list of {role, content}) to Gemini contents format."""
    gemini_contents = []
    for msg in branch_history:
        gemini_role = "model" if msg["role"] == "assistant" else "user"
        gemini_contents.append({
            "role": gemini_role,
            "parts": [{"text": msg["content"]}],
        })
    return gemini_contents


def generate_response(contents: list) -> str:
    """Call Gemini with contents (list of {role, parts}) and return response text."""
    client = genai.Client()
    response = client.models.generate_content(
        model=config.get_gemini_model(),
        contents=contents,
    )
    return response.text
