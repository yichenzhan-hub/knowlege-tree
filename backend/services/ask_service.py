"""Orchestrate: save user node -> load branch -> call Gemini -> save assistant node."""
from backend.repositories import node_repo
from backend.services.gemini_client import build_gemini_contents, generate_response


def run_ask(conn, roadmap_id: str, parent_id, prompt: str):
    """
    Execute the full ask flow. Caller must manage conn (commit/rollback/close).
    Returns dict: user_node_id, ai_node_id, ai_response.
    """
    # Step 1: Save user message
    user_row = node_repo.insert_node(conn, roadmap_id, parent_id, "user", prompt)
    user_node_id = user_row["id"]

    # Step 2: Fetch branch history (from root to this user node)
    branch_history = node_repo.get_branch_context(conn, str(user_node_id))

    # Step 3: Format for Gemini and call
    gemini_contents = build_gemini_contents(branch_history)
    ai_text = generate_response(gemini_contents)

    # Step 4: Save assistant node
    ai_row = node_repo.insert_node(conn, roadmap_id, str(user_node_id), "assistant", ai_text)
    ai_node_id = ai_row["id"]

    return {
        "user_node_id": user_node_id,
        "ai_node_id": ai_node_id,
        "ai_response": ai_text,
    }
