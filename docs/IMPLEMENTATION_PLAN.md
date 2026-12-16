# Implementation plan

## Phase 1 — Grammar foundation

- [x] FastAPI skeleton and typed API schema
- [x] Local LanguageTool adapter
- [x] React editor and review panel
- [x] Docker Compose setup
- [x] Initial API tests
- [ ] Execute tests in a provisioned build environment
- [ ] Verify real LanguageTool container behavior
- [ ] Add CI and browser end-to-end tests

## Phase 2 — Local AI

- Ollama health and model discovery
- Provider interface and strict JSON validation
- Rewrite, tone and explanation endpoints
- Prompt-injection hardening and meaning-preservation tests
- No automatic model downloads

## Phase 3 — Personalization

- SQLite migrations
- Opt-in history
- Personal dictionary
- Preferences and correction feedback

## Phase 4 — Desktop

- Tauri 2 shell
- Local backend lifecycle
- Linux packages and dependency diagnostics

## Phase 5 — Browser extensions

- Chrome Manifest V3
- Firefox implementation
- Secure local pairing
- Textarea/contenteditable selection workflows
- Sensitive-field and site exclusions

## Phase 6 — Release

- Offline provisioning bundle
- Dependency and model license inventory
- Network-egress audit
- Security, performance and end-to-end checks
- Installation and recovery documentation

A feature is not complete merely because source files exist. Mark it complete only after relevant tests are executed and their actual result is recorded. Do not claim full offline operation until the complete installation passes tests with network access disconnected.
