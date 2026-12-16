# Offline mode

Phase 1 is designed for local execution, but dependencies must first be acquired. Docker image pulls, npm package installation and Python package installation require an initial network connection unless they are already cached.

## Current behavior

- Browser UI talks to the local FastAPI backend.
- FastAPI sends grammar requests to the local LanguageTool service.
- No remote grammar API is configured.
- No user text is persisted.
- The stylesheet uses system fonts; it does not require remote font downloads.

## Before a fully offline release

1. Pin container image versions by immutable digest.
2. Export the LanguageTool image and required runtime images.
3. Vendor or cache Python wheels and npm packages with lockfiles.
4. Bundle required LanguageTool data and dictionaries.
5. Provision Ollama and a selected model in a later phase.
6. Record hashes and licenses for every bundled artifact.
7. Test install, startup, grammar check and AI features with network disconnected.

This repository is not yet a complete offline installation bundle.
