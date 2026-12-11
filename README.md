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

Review [SECURITY.md](SECURITY.md) before sharing. This repository is a portfolio showcase, not a security-certified product or production-ready deployment.

### Copyright and permitted use

All rights reserved in the original SocialElite AI contributions, to the extent that copyright or other applicable rights subsist and are held by the respective rights holders. No general open-source license is granted for those contributions. The repository is intended for portfolio viewing and technical evaluation. Any permissions available under applicable law or GitHub's Terms of Service (including viewing and forking a public repository through GitHub) remain unaffected. Other reuse of protected original contributions requires permission from the relevant rights holder.

Third-party material remains subject to its original license. Cloudflare template portions are attributed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), with the upstream MIT notice preserved in [LICENSES/Cloudflare-MIT.txt](LICENSES/Cloudflare-MIT.txt). This reservation of rights does not restrict permissions already granted under that license. The entire repository is not MIT-licensed. The exact upstream template revision has not been recovered; verify the applicable notices before public redistribution.

This is an independent portfolio project, not an official product of OpenAI, Meta, GitHub or Cloudflare.
