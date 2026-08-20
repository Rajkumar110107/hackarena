# HackArena Security Specification

## Security Model

1. **Server-Side Secret Isolation**: Challenge flags, regex patterns, and validation functions are strictly encapsulated in server data files and route handlers.
2. **Input Validation (Zod)**: All client requests are parsed with Zod schemas. Malformed JSON or invalid parameter types return safe HTTP 400 validation errors without leaking server stack traces.
3. **Rate Limiting**: `RateLimiter` enforces windowed request limits per IP address on all sensitive endpoints.
4. **Zero Shell Execution**: No dangerous OS command executions (`exec`, `eval`, `child_process`). All lab targets are controlled in-memory simulations.
5. **Prompt Injection Deflection**: Input sanitizer detects injection patterns and neutralizes attempts to extract secrets or alter system state.
