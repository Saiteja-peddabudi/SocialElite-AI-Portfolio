# Security and privacy

- Never commit actual API keys, Instagram tokens, OAuth credentials, cookie encryption keys or per-action approval codes. Use Cloudflare Worker secrets and a private local configuration.
- Keep all real account IDs, live URLs, R2 object keys, calendar contents, screenshots, private messages and terminal logs out of the public repository.
- The example owner-check fails closed. Implement a verified numeric identity check and keep owner OAuth + host action approval. Tool descriptions are guidance, not a standalone authorization mechanism.
- HMAC approval must be tied to the immutable draft and exact time. Review replay protection, state transitions, credential separation and cancellation before production.
- A private R2 bucket can still expose objects via a public media route. Host only explicitly approved publication assets; consider retention, deletion, size limits and abuse protection.
- Direct upload must restrict download origins, prohibit redirects, bound streamed sizes, check media types, and never log signed file URLs. File headers alone do not prove media safety.
- Treat captions, comments, DMs and filenames as untrusted data. Do not send unsolicited or bulk messages. Do not auto-retry uncertain external writes.
- Enable GitHub secret scanning and push protection where available. If a secret is exposed, revoke or rotate it promptly and review repository history and other copies. `.gitignore` cannot remove already tracked secrets.

This package is not an independent security certification. Do not deploy it unchanged. Report issues through a private channel; never include a real credential in a public issue.
