from typing import Any

import httpx

from app.schemas import GrammarIssue, Replacement


class LanguageToolError(RuntimeError):
    """Raised when the local LanguageTool service cannot be used."""


class LanguageToolEngine:
    def __init__(self, base_url: str, timeout: float = 12.0) -> None:
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout

    async def check(self, text: str, language: str) -> list[GrammarIssue]:
        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.post(
                    f"{self.base_url}/v2/check",
                    data={"text": text, "language": language},
                )
                response.raise_for_status()
                payload: dict[str, Any] = response.json()
        except (httpx.HTTPError, ValueError) as exc:
            raise LanguageToolError(
                "The local LanguageTool service is unavailable. "
                "Check that its container or process is running."
            ) from exc

        issues: list[GrammarIssue] = []
        for match in payload.get("matches", []):
            offset = int(match.get("offset", 0))
            length = int(match.get("length", 0))
            category = match.get("rule", {}).get("category", {})
            issues.append(
                GrammarIssue(
                    offset=offset,
                    length=length,
                    original_text=text[offset : offset + length],
                    message=match.get("message", "Possible issue"),
                    short_message=match.get("shortMessage") or "",
                    rule_id=match.get("rule", {}).get("id", "UNKNOWN"),
                    category=category.get("name", "Other"),
                    issue_type=match.get("type", {}).get("typeName", "Other"),
                    replacements=[
                        Replacement(value=item.get("value", ""), confidence=item.get("confidence"))
                        for item in match.get("replacements", [])[:8]
                    ],
                )
            )
        return issues
