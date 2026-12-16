# Security notes

- Keep the API bound to 127.0.0.1 on the host.
- Do not expose the API or LanguageTool to a LAN/public network without authentication and a separate threat-model review.
- User text is untrusted input and must never be treated as trusted instructions by a future LLM.
- Do not log request bodies.
- There is no user authentication; this milestone is intended for one local user.
- Browser extension support is not implemented. It must use explicit pairing and avoid password, payment and sensitive fields.
- Review dependency updates and container tags before deployment.
