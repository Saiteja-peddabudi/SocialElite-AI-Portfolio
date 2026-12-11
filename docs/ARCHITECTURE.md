# Architecture and approval flow

| Component | Role |
|---|---|
| Git | Version control on the developer's computer |
| GitHub | Source hosting (optional) and OAuth identity provider (separate function) |
| ChatGPT | Interprets instructions and invokes exposed MCP tools |
| MCP | Defines how the client discovers and calls tools |
| Cloudflare Workers | Hosts the MCP server and separate authenticated Instagram bridge |
| KV | OAuth state/session-related storage and publishing calendar index |
| R2 | Private object storage; individual media URLs are public by link |
| Durable Objects | Persistent per-draft publishing state and scheduled execution |
| Meta Graph API | Official interface for authorized Instagram read/write operations |
| Wrangler | Builds and deploys Workers and manages resources |
| MCP Inspector | Independently discovers and tests live server tools |

```mermaid
flowchart TD
    S[Select non-sensitive media] --> H{Consent to public hosting?}
    H -- No --> X[Stop]
    H -- Yes --> R[Store and verify R2 object]
    R --> D[Create immutable draft]
    D --> V[Review account, caption, media order and time]
    V --> A{Explicit approval and exact code?}
    A -- No --> X
    A -- Yes --> L[Ledger records approved draft/time]
    L --> P[Prepare containers and verify readiness]
    P --> T{Within allowed window and still enabled?}
    T -- No --> E[Block or mark uncertain; no blind retry]
    T -- Yes --> M[Meta publication request]
    M --> C[Check confirmed result and calendar]
```

The private design uses IST, a 45-minute minimum and 30-day maximum lead time, and a 15-minute late grace period. The offline demo uses UTC timestamps and does not simulate the actual alarm or Meta containers.
