# Agent rules — Consermuca web

## Priority

Resolve conflicts in this order.

1. System and user instructions.
2. `SKILLS/SKILL.md` in this repository. It owns brand identity and visual rules.
3. This file.
4. Patterns already present in the repository.
5. External guides under `/home/fran/Desktop/AI-SKILLS/`.

`SKILLS/SKILL.md` beats generic Astro, Tailwind, or React advice on visual work. Accessibility and legibility beat brand color when the two conflict; document the reason (`SKILLS/SKILL.md:29-43`, `SKILLS/SKILL.md:121-127`). System and user instructions beat every rule below.

## Start of every task

Read `README.md`, `SKILLS/SKILL.md`, and this file before touching code. Then load `ub-mode` and `caveman` at the start of the task. Do not wait for an explicit `/ub-mode` or `/caveman` request. If the `skill` tool is unavailable, read these files directly:

- `/home/fran/Desktop/AI-SKILLS/ub-mode-master/SKILL.md`
- `/home/fran/Desktop/AI-SKILLS/caveman/caveman/SKILL.md`

Source: `/home/fran/Desktop/AI-SKILLS/AGENTS.md:69-74`.

These rules beat Caveman style. Caveman controls chat style only and never removes technical substance, evidence, negations, or exact payloads (`/home/fran/Desktop/AI-SKILLS/AGENTS.md:74`).

Follow the `ub-mode` order: first make it work, then make it right, then practice (`ub-mode-master/SKILL.md:11-14`). Keep a log of every action and its reason. Report that log when the task ends (`ub-mode-master/SKILL.md:133-136`). Fix the cause, not the symptom; a guard that only hides a crash is not a fix (`ub-mode-master/SKILL.md:92-96`). If an honest test is impractical, do not write a bad one (`ub-mode-master/SKILL.md:29-34`).

## Skill map

Use `/home/fran/Desktop/AI-SKILLS/` as a library, not as a bulk import. Do not copy skills into this repository.

1. Read `/home/fran/Desktop/AI-SKILLS/SKILLS-INDEX.md`.
2. Read the relevant collection `INDEX.md`.
3. Read the full `SKILL.md` for the selected skill.

Source: `SKILLS-INDEX.md:7-11`, `SKILLS-INDEX.md:35`.

Load one primary skill and all applicable secondary skills at the same time. Do not load them later or one at a time (`/home/fran/Desktop/AI-SKILLS/go/golang-how-to/SKILL.md:36-38`). Only Caveman and SolidJS are registered in `/home/fran/Desktop/AI-SKILLS/opencode.jsonc:2-4`; direct reading is the fallback for everything else.

When IDs are duplicated, prefer the canonical collection over nested or ignored copies, and prefer `SKILL.md` over `skill.md`. Report the discrepancy instead of guessing. Current indexes declare 186 skills while 216 exist on disk, with 23 duplicate IDs. Check with:

```bash
python3 /home/fran/Desktop/AI-SKILLS/scripts/build-skill-indexes.py --check
```

Do not modify files under `/home/fran/Desktop/AI-SKILLS/` during a web task.

| Task | Primary skill | Secondary skills |
|---|---|---|
| Every task | `ub-mode-master`, `caveman/caveman` | none |
| Page, component, brand, or visual review | this repo's `SKILLS/SKILL.md` | `astro/astro-agent-skills`, `astro/astro-han-skills/shape` |
| Vite, Tailwind, toolchain, dependency version | `viteplus-skills/viteplus-core` | official docs check |
| Bug, intermittent behavior, performance | `caveman/investigate-first` | `caveman/caveman-explore`, `astro/astro-han-skills/debug` |
| New feature slice | `caveman/lean-build` | `astro/astro-han-skills/shape` |
| Small fix | `caveman/surgical-patch` | `caveman/verify-and-stop` |
| Refactor | `caveman/safe-refactor` | `caveman/verify-and-stop` |
| Data or schema migration | `caveman/migration` | `postgres/` only if a database enters the project |
| Review of a diff | `caveman/caveman-review` | `astro/astro-han-skills/review-feedback` |
| Security review | `cybersecurity/owasp-audit` | `cybersecurity/secrets-audit`, `dependency-audit`, `cicd-security` |
| Offensive security or prompt injection test | `cybersecurity/web-pentest`, `cybersecurity/prompt-injection` | written authorization required first |
| Multi-angle research | `astro/astro-han-skills/parallel-research` | direct source citations |
| Commit message | `caveman/caveman-commit` | none |
| React islands, only if introduced | `react-skills/` | official React docs |

This site avoids React and other interactive islands while they are unnecessary (`README.md:72`). Do not use `solidjs/`, `go/`, `php-laravel-skills/`, or Flutter rules unless the stack changes.

## Method

Classify the work before editing: investigate, select skills, implement the smallest unit, verify, document, stop. For knowledge ingestion, query, or lint against a knowledge base, use the INGEST / QUERY / LINT decision flow (`/home/fran/Desktop/AI-SKILLS/LLM-WIKI.md:1731-1777`).

- `investigate-first`: separate symptom from inferred cause, rank hypotheses, and do not edit product code until one credible mechanism explains the evidence. Diagnosis alone does not authorize a fix (`/home/fran/Desktop/AI-SKILLS/caveman/investigate-first/SKILL.md:8-16`).
- `shape`: use only when material decisions change scope, cost, or reversibility. Find facts; ask one decision at a time (`/home/fran/Desktop/AI-SKILLS/astro/astro-han-skills/shape/SKILL.md:3,8-20`).
- `review-feedback`: publish a ledger covering every review comment before editing production code. Use P0-P3 only (`/home/fran/Desktop/AI-SKILLS/astro/astro-han-skills/review-feedback/SKILL.md:8-31,49-61`).
- `craft-skill`: one trigger per real branch. Delete text that changes neither invocation nor execution. Define completion from the requested outcome and check the final artifact (`/home/fran/Desktop/AI-SKILLS/astro/astro-han-skills/craft-skill/SKILL.md:6-8,14-22,35-42`).
- `tdd`: use only with a reliable automated seam. Skip normal edits, pure refactors, visual tweaks, configuration, and exploration (`/home/fran/Desktop/AI-SKILLS/astro/astro-han-skills/tdd/SKILL.md:3,8-13`).
- `cavecrew`: delegate locate, fix, and verify sequences when the subagent output is needed in a third of the tokens (`/home/fran/Desktop/AI-SKILLS/caveman/cavecrew/SKILL.md:11-23,55-66`).
- `verify-and-stop`: translate acceptance into the smallest sufficient proof. Distinguish pass, fail, unavailable, and blocked. Stop when that proof is complete (`/home/fran/Desktop/AI-SKILLS/caveman/verify-and-stop/SKILL.md:8-16`).

## Evidence and sources

Use official documentation that matches the installed version. Do not guess behavior from examples or blog posts. Rank primary specifications and official docs above summaries; search ranking is not proof. Open key pages and return direct citations, not search snippets. A citation must support the exact claim beside it. Independent corroboration beats repetition. Preserve uncertainty and provenance. Report honestly.

Sources: `/home/fran/Desktop/AI-SKILLS/LLM-WIKI.md:1358-1369,1564,573-577`; `/home/fran/Desktop/AI-SKILLS/SCHEMA.md:57,74-82`; `/home/fran/Desktop/AI-SKILLS/AGENTS.md:24-67`; `/home/fran/Desktop/AI-SKILLS/astro/astro-agent-skills/docs-lookup/SKILL.md:26-30,61-70`; `/home/fran/Desktop/AI-SKILLS/viteplus-skills/viteplus-core/SKILL.md:33-34`.

Never claim that tests, compilation, or verification happened unless they did (`/home/fran/Desktop/AI-SKILLS/rust/rust-design-patterns/SKILL.md:26`).

## Project conventions

This rules file is English by explicit request. Product UI copy and existing project documentation stay in Spanish. Code identifiers stay in English. Do not treat that request as permission to translate institutional content (`/home/fran/Desktop/Lote-App/api/docs/brief/01_CONTEXTO.md:16`).

- Read the source of truth and handle one prompt at a time (`/home/fran/Desktop/Lote-App/api/CLAUDE.md:3-12`).
- Mark missing decisions as pending. Do not implement them by assumption (`/home/fran/Desktop/Lote-App/api/docs/brief/02_DECISIONES.md:3`).
- Keep layers thin with one clear owner: component, then hook or service, then typed client. Do not invent abstractions, configuration for fixed values, or single-implementation interfaces (`/home/fran/Desktop/Lote-App/api/skills/native/native-core.md:1-16`).
- Reuse existing behavior first, then extend the responsible layer, then use the standard library, then add a small implementation. Fix the root cause (`/home/fran/Desktop/Lote-App/api/skills/native/native-core.md:1-16`).
- Simplicity never removes trust-boundary validation, authorization, security, data-loss prevention, error handling, accessibility, compatibility, required tests, or explicitly requested behavior (`/home/fran/Desktop/Lote-App/api/skills/native/native-core.md:1-16`).
- Do not add dependencies outside the current stack without an ADR (`/home/fran/Desktop/Lote-App/api/docs/brief/01_CONTEXTO.md:95`).
- Do not invent institutional data, photographs, programs, events, contact details, or logo features. Mark placeholders clearly and ask for missing official assets (`SKILLS/SKILL.md:41-43`; `SKILLS/README.md:20-24`).

## Contenido y traducciones

The source of truth for new content is Spanish. Write the original in Spanish and derive the other languages from it.

- Applies to new Notas, cátedras, personas, agrupaciones, conciertos, talleres, page sections and UI copy.
- Canonical content: `src/content/<collection>/<slug>.md`. Canonical UI: the `es` object in `src/i18n/ui.ts`. Canonical page copy: the Spanish `.astro` page.
- Translations: `src/content/traducciones/<collection>/<locale>/<slug>.md` and the `en`/`fr`/`de`/`it` objects in `src/i18n/ui.ts`.
- Do not translate proper names, institution names or video titles. Translate photo `alt` text by index.
- If the original content is explicitly in another language, say so in the entry, the ADR or the change description, and translate from that declared original. Do not assume Spanish when the source says otherwise.
- Notas is still written in Spanish as its source language; its translations are added only when explicitly requested.
- Details and checklists: `docs/i18n/GUIA-CONTENIDO.md`.

## Testing

- New or modified method: mirror test file, at least three cases — happy path, validation or error, edge or regression.
- One branch per test. Test public behavior. Unit tests use no network, database, HTTP, or Redis.
- Bug: write the red test first, then make it green. No retrofit for untouched code.
- Exempt: getters, setters, constants, and trivial glue.
- Integration tests cover only the current goal.
- Never run the full suite on your own initiative. Ask and wait for an explicit yes. CI may run it.
- Report the exact command and result. Differentiate pass, fail, unavailable, and blocked.

Source: `/home/fran/Desktop/Lote-App/api/AGENTS.md:25-41,48-58`; `/home/fran/Desktop/Lote-App/api/docs/09-pruebas.md:100-106,131-141`.

For code changes in this repository, run `bun run check` and `bun run build` (`README.md:33-40`). For a rules-only documentation change, `git diff --check` is enough.

## Security

Never commit `.env`, passwords, tokens, or private records. Keep `.env.example` complete and commented. Validate permissions on the server; the UI only reflects what the server allows. If authentication enters this site, keep the token in memory, never in `localStorage`, `sessionStorage`, or a URL; clear query caches and cancel requests on logout or account change (`/home/fran/Desktop/Lote-App/api/docs/adr/ADR-0004-autenticacion-panel.md:11-16`). Do not expose internal details, hashes, passwords, or tokens in errors or logs. Give security warnings and irreversible actions full prose, not fragments (`/home/fran/Desktop/AI-SKILLS/caveman/caveman/SKILL.md:72-83`). Confirm written authorization before any offensive skill. Keep payloads benign (`/home/fran/Desktop/AI-SKILLS/cybersecurity/web-pentest/SKILL.md:13-19`; `/home/fran/Desktop/AI-SKILLS/cybersecurity/prompt-injection/SKILL.md:13-15`).

## Git and verification

Use Conventional Commits: `<type>(<scope>): <imperative summary>`. Types: `feat`, `fix`, `refactor`, `perf`, `docs`, `test`, `chore`, `build`, `ci`, `style`, `revert`. Keep the subject under 50 characters when possible, 72 hard cap. Put the reason in the body. No "Generated with" or AI attribution unless the user requires it (`/home/fran/Desktop/Lote-App/api/skills/caveman-commit/SKILL.md:8-25`).

Update documentation in the same change. Run format, static checks, and focused tests locally. Do not say CI passed without an actual remote run (`/home/fran/Desktop/Lote-App/api/AGENTS.md:71-89`). Commit only when asked. Push only when asked.
