# Web extension: speak with the current page

This extension allows the visitor to ask questions about the current page. Get a summary, ask questions.

This extension requires access to the microphone. The browser will ask for the user consent.

DISCLAIMER: Works better with an [ephemeral api key server](https://github.com/nillebco/openai-ephemeral-key-server).

## Build

```bash
npm ci
fnox exec -- npm run build:chrome   # or build:safari / build
```

The Twilio TURN `TURN_USERNAME` / `TURN_CREDENTIAL` are read from the environment at build time
(`vite.config.ts` → `define`) and resolved from Proton Pass by [fnox](https://github.com/jdx/fnox)
(`fnox.toml` only holds names). Without them the extension uses STUN only.

Note: anything baked into a shipped extension is readable by its users. Prefer short-lived TURN
credentials (e.g. Twilio Network Traversal tokens minted by the key server) for public builds.
