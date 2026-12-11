# SocialElite AI — v3.6 portfolio edition

**Owner-controlled Instagram management via ChatGPT, MCP and Cloudflare.**

A sanitized showcase of a private integration built with TypeScript, JavaScript, GitHub OAuth, Cloudflare Workers, KV, R2, Durable Objects and the Meta Graph API. The portfolio contains a source reference and a separately runnable offline demonstration. It contains no live account data or actual credentials.

## What it does

- Read account profile, posts, reach, audience data, comments and inbox messages.
- Prepare single comment/DM replies subject to owner approval and platform rules.
- Create immutable photo, Reel or carousel drafts and check media preparation.
- Host selected JPEG/MP4 media in R2 and inspect the result.
- Approve an exact draft or its exact scheduled publication time using a local HMAC approval code; use a Durable Object ledger for state and alarms.
- Display a publishing calendar; cancel eligible drafts.

The v3.6 source reference adds a direct file-upload tool to the v3.5 23-tool design. **Deployment and tool discovery were demonstrated in the private project; end-to-end direct upload and scheduled publication were not established by the available evidence.** No claim is made that every write path has been tested.

## Architecture

```mermaid
flowchart TD
    U[Owner] --> C[ChatGPT MCP client]
    C --> M[Cloudflare MCP Worker]
    M -. authentication .-> G[GitHub OAuth]
    M -. session state .-> K[KV]
    M --> B[Instagram bridge Worker]
    B --> A[Meta Graph API]
    A --> I[Instagram account]
    M --> R[Private R2 bucket]
    M --> D[Durable Object publishing ledger]
    D --> B
    R -. individual public media URL .-> A
```

See [architecture details](docs/ARCHITECTURE.md) and [tool inventory](docs/TOOLS.md).

## Run the safe demonstration

Requires Node.js 20+; no packages or credentials required. From the extracted folder:

```sh
npm test
npm run demo
```

This simulation demonstrates synthetic profile data, immutable draft IDs, exact-time approval, schedule windows and cancellation. It does not implement the MCP protocol or contact any external service. It never publishes, uploads, or schedules a real post.

## Repository map

- `demo/`, `tests/`: independent runnable simulation and unit tests.
- `reference/mcp/src/`: reconstructed and sanitized v3.6 MCP source modules.
- `reference/bridge/`: sanitized v3.4 bridge retained by the v3.6 design.
- `reference/helpers/`: non-executable reference copies of local owner tools.
- `reference/*/wrangler.example.jsonc`: dummy configuration; all external write switches off.
- `docs/`: architecture, provenance, development lessons and publishing checklist.

## Rebuilding in a separate environment

The reference is **not a standalone production deployment**. Exact original OAuth utilities, generated environment types, dependency manifests and lockfiles are not available. The owner-check stub intentionally denies every request. Do not overwrite a working private installation. For an independent implementation, start with the upstream [Cloudflare GitHub OAuth MCP demo](https://github.com/cloudflare/ai/tree/main/demos/remote-mcp-github-oauth), preserve its authentication protections, pin and review compatible dependencies, replace placeholder values with new resources, and implement an immutable numeric owner-ID check. Keep write switches disabled until independently tested. Use separate Cloudflare secrets for credentials; never commit secret values. See [rebuild checklist](docs/REBUILD.md).

## Security and licensing

Review [SECURITY.md](SECURITY.md) before sharing. The repository is a portfolio candidate, not a security-certified product. Upstream template portions are attributed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). A license for the project's own contributions has not been selected; do not represent the entire repository as MIT licensed.
