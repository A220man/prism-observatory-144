# Changelog

## 1.0.0 — work-in-progress checkpoint

Partial code published for continued development. Known issues: STATUS.md.

## [1.0.0] - 2026-12-08

### Added
- Initial core package setup with `@astryxdesign/core`, `@stylexjs/stylex`, and `@astryxdesign/theme-neutral`
- StyleX configuration file (`stylex.config.ts`)
- Basic React application entry point (`src/index.tsx`) with `ThemeProvider` and `NeutralTheme`
- Vite development server configuration
- Test suite (`tests/core-setup.test.ts`) verifying core package imports and functionality

### Changed
- Updated `package.json` with proper dependencies and scripts
- Created `vite.config.ts`, `tsconfig.json`, `index.html`

### Fixed
- Resolved dependency version conflicts between `@astryxdesign/*` packages and `@stylexjs/stylex`
- Fixed `package.json` scripts for dev, build, preview, and test workflows
