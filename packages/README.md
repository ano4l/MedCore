# Packages

Shared libraries live here once implementation begins.

Planned packages:

- `api-client`: generated or typed API client shared by web and mobile.
- `config`: shared lint, TypeScript, and formatting configuration.
- `ui`: shared design-system wrappers around shadcn/ui components.
- `validators`: shared Zod schemas and client-safe validation helpers.

Keep regulated server-only logic out of shared frontend packages.
