from pydantic import BaseModel, Field, field_validator


class GrammarCheckRequest(BaseModel):
    text: str = Field(min_length=1)
    language: str = Field(default="en-GB", min_length=2, max_length=16)

    @field_validator("text")
    @classmethod
    def text_must_not_be_blank(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("Text must contain at least one non-whitespace character.")
        return value


class Replacement(BaseModel):
    value: str
    confidence: float | None = None


class GrammarIssue(BaseModel):
    offset: int
    length: int
    original_text: str
    message: str
    short_message: str = ""
    rule_id: str
    category: str = "Other"
    issue_type: str = "grammar"
    replacements: list[Replacement] = Field(default_factory=list)


class GrammarCheckResponse(BaseModel):
    language: str
    match_count: int
    issues: list[GrammarIssue]
    engine: str = "LanguageTool"
