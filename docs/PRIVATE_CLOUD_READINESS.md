# Private cloud readiness (strictly free, no billing)

## Decision: deployment is blocked under the current constraints

The user requires:
- no billing account or payment method;
- private access only;
- username/password authentication;
- no public unauthenticated access;
- a working React + FastAPI + LanguageTool stack.

The current application uses three Compose services:
- React/Vite web frontend;
- FastAPI backend;
- Java LanguageTool server with a configured 1 GB heap.

A free static-site host can serve the frontend but cannot run the FastAPI and Java services. Render free web services are publicly reachable at their service URL unless the application itself enforces authentication, sleep after 15 minutes, and have ephemeral filesystems. Their free instance resources are not a validated fit for the current Java heap plus Python API. Hugging Face private Docker Spaces require a paid plan. Therefore, do not deploy the current stack to a public URL and assume that a private GitHub repository makes the running service private.

## Current security posture

The checked-in Compose file binds the API and web development ports to `127.0.0.1`; LanguageTool is only exposed on the internal Compose network. Preserve these defaults. Do not change either bind address to `0.0.0.0` on a public host.

There is currently no application-level username/password authentication. Do not expose the API or frontend to the internet until authentication is implemented and tested end-to-end. A frontend-only password screen is insufficient because callers can bypass it and call the API directly.

## Required work before any remote deployment

1. Implement server-side authentication for every API route, with secure password hashing (Argon2id or bcrypt), session rotation, CSRF protection for cookie-authenticated state-changing requests, secure/HttpOnly/SameSite cookies, login throttling, and logout.
2. Protect the frontend and API at the same origin; do not rely on client-side route guards.
3. Add an initial-admin provisioning command that reads credentials from environment variables or a secret manager and never logs the password.
4. Add tests for unauthenticated API rejection, invalid passwords, successful login, session expiry, logout, rate limiting, and CSRF.
5. Replace the Vite development server with a production static build served by a production web server.
6. Package LanguageTool and FastAPI with explicit memory limits and test actual peak memory under grammar-check workloads.
7. Add TLS and security headers at the hosting edge.
8. Confirm the selected provider supports a private service / access gateway without requiring a paid tier or billing account.

## No-billing hosting assessment

- Render offers free web services, but they sleep after inactivity, use ephemeral filesystems, and have resource limits. They are not approved for this full Java + Python workload until measured and verified.
- Hugging Face private Docker Spaces require a paid plan; free static Spaces cannot run this stack.
- A static frontend deployment alone is not a functioning grammar checker because the API and LanguageTool engine would still need a secure, reachable host.

## Safe current operation

Use the checked-in Docker Compose setup on a trusted local machine or private network only. Keep the loopback bindings. Do not create a public Render service, public tunnel, or public DNS record for this app.

## Go/no-go

**NO-GO:** internet deployment under the user's strict no-billing + private + password requirements until an eligible host and end-to-end authentication are implemented and tested.

**GO:** continue local Docker use and complete the authentication, production container, memory profiling, and provider qualification work first.

Official references:
- https://render.com/docs/free
- https://huggingface.co/docs/hub/spaces-overview
