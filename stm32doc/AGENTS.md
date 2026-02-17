# STM32Doc VS Code Extension - Agent Instructions

## What we're building
A VS Code extension that reads STM32CubeMX `.ioc` files and generates deterministic documentation (`HARDWARE.md`), plus IDE helpers (hover/diagnostics) later.

## Source of truth
For MVP, `.ioc` is the source of truth. Do NOT infer pin mappings from datasheets or PDFs.

## Current state
- Command: "STM32: Generate Hardware Docs"
- Looks for `**/*.ioc` and writes `HARDWARE.md` to workspace root
- Sample file: `sample.ioc`

## Conventions
- Deterministic output (no timestamps).
- Keep changes small and focused.
- Prefer readability over cleverness.

## How to run
- Install deps: `npm install`
- Build/watch: `npm run watch`
- Debug: press F5 in VS Code and run the command in Extension Development Host
- Lint/test (if configured): `npm run lint`, `npm test`

## What to change for the next task
Improve parsing to generate a real Markdown pin table from `.ioc` key/value pairs.
Only edit: `src/extension.ts` for now.
