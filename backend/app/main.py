from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import router
from app.config import settings
from app.engines.languagetool import LanguageToolEngine


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.grammar_engine = LanguageToolEngine(
        settings.languagetool_url,
        timeout=settings.request_timeout_seconds,
    )
    yield


app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    description="Local-first writing assistant API.",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)
app.include_router(router)
