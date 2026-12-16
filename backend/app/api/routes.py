from fastapi import APIRouter, HTTPException, Request, status

from app.config import settings
from app.engines.languagetool import LanguageToolError
from app.schemas import GrammarCheckRequest, GrammarCheckResponse

router = APIRouter(prefix="/api/v1")


@router.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok", "app": settings.app_name, "grammar_engine": "LanguageTool"}


@router.post("/grammar/check", response_model=GrammarCheckResponse)
async def grammar_check(payload: GrammarCheckRequest, request: Request) -> GrammarCheckResponse:
    if len(payload.text) > settings.max_text_chars:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"Text exceeds the {settings.max_text_chars:,} character limit.",
        )

    try:
        issues = await request.app.state.grammar_engine.check(payload.text, payload.language)
    except LanguageToolError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    return GrammarCheckResponse(
        language=payload.language,
        match_count=len(issues),
        issues=issues,
    )
