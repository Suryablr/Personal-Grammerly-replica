# Architecture

## Phase 1 runtime

    Browser (127.0.0.1:5173)
          |
          | local Vite API proxy
          v
    FastAPI (127.0.0.1:8000)
          |
          | HTTP POST /v2/check
          v
    LanguageTool service (private Compose network)

The React UI never contacts LanguageTool directly. FastAPI normalizes LanguageTool findings into stable Pydantic response models. Text is held in request memory and is not persisted.

## Planned architecture

- Web, Tauri desktop and browser extension share the same versioned FastAPI contract.
- Grammar provider and AI provider are separate interfaces.
- LanguageTool remains usable when Ollama is stopped.
- Ollama is local-only and planned for Phase 2.
- SQLite-backed history and dictionary are opt-in features planned for Phase 3.

## Security defaults

- Host-published API binds to loopback.
- LanguageTool is exposed only on the internal Compose network.
- CORS allows local web UI origins only.
- Request content length is bounded.
- Application request bodies are not logged or persisted.
- Browser extension pairing and authentication are required before extension support ships.
