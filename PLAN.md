# Product development plan

Each round completes one feature or repair. Future items are planned, not implemented claims.

## Current round

fp002-about-page

## Roadmap

### fp001-core-setup — Core package installation and configuration

Status: done

Acceptance:
- package.json with @astryxdesign/core dependency
- stylex config file
- basic React app entry point

Implementation: `package.json`, `stylex.config.ts`, `src/index.tsx`

Tests: `tests/core-setup.test.ts`

### fp002-about-page — About page feature

Status: in_progress

Acceptance:
- About page component under /about route
- Links to GitHub and documentation

Implementation: `src/routes/about.tsx`, `vite.config.ts route config`

Tests: `tests/about-page.test.ts`

