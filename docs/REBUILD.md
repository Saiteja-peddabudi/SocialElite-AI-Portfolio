# Independent rebuild checklist

1. Review upstream licensing and compatible package versions. Recover the missing OAuth utilities from the matching template revision, not from an unrelated current API without checking compatibility.
2. Create separate test Worker names, KV, private R2 and Durable Object resources. Do not reuse existing live resources. Replace example.invalid origins and placeholder values in the reference modules, use a verified numeric GitHub identity and preserve CSRF/session checks. Configure GitHub OAuth callback `/callback` on the new MCP origin.
3. Obtain your own eligible Instagram account and authorized Meta app, permissions and access token. Review current Meta platform requirements; the archived API version is not a guarantee of ongoing compatibility.
4. Add secret values via `wrangler secret put` in the appropriate Worker, never in a tracked config or terminal transcript. Bridge and MCP must share the correct bridge authentication key; keep separate owner approval controls. Review whether to separate signing and bridge secrets before production.
5. Pin dependencies and generate environment typings. Use a real `wrangler.jsonc` only locally; never copy example configuration into a live project. Build with `npx wrangler deploy --dry-run --outdir dist-check`. Verify each new tool name in the bundle individually.
6. Deploy only a new test environment. Check `npx wrangler deployments status`, then reconnect MCP Inspector and confirm the entire tool registry. If Inspector is stale, restart it; use `npx wrangler tail` for runtime diagnostics without exposing credentials.
7. Refresh the ChatGPT integration only after Inspector confirms the tools. Test read operations, owner-denied access and media handling with synthetic non-sensitive files. Confirm exact file paths/extensions.
8. Separately approve and test each write path. Enable write switches one at a time. Do not claim a successful live publication merely from an enabled switch. Verify the exact result, handle ambiguous responses without automatic retries, and keep a rollback plan.

This is a migration checklist, not a tested deployment recipe. The public package deliberately has no live connection.
