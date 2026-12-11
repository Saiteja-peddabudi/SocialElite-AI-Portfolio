# Provenance and limitations

Source inputs: the available private v3.5 recovery archive and v3.6 direct-media upgrade module. The MCP entry point is reconstructed from archived patches, not retrieved from a running Worker. The original v3.4 bridge is retained with dummy account references. The v3.6 tool registration is applied in the reconstructed entry point.

Sanitization: real worker origins, account handles and numeric IDs, KV identifiers, and private bucket names were removed or replaced. No original logs, screenshots, private reports, compiled bundles, original archives, Git history or real media were included. The owner-check implementation is replaced with a deny-all stub. External write switches in examples are false. Original helper logic is retained as text reference only.

Missing: exact current local owner implementation, OAuth helpers (`utils.ts`, `workers-oauth-utils.ts`), generated environment typings, dependency manifests/lockfiles and any subsequent unrecorded manual changes. Therefore the reference is not a byte-for-byte source backup or deployable project. No production security audit, full TypeScript type check or live write test was conducted for this portfolio package.

The offline demo and unit tests are new, intentionally independent illustrations of the concepts. They do not test the recovered production code.
