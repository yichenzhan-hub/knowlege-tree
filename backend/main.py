"""FastAPI app factory: CORS, router registration only."""
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend import config
from backend.routers import nodes, roadmaps, ask

load_dotenv()

app = FastAPI(title="Knowledge Tree API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=config.get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(nodes.router)
app.include_router(roadmaps.router)
app.include_router(ask.router)
