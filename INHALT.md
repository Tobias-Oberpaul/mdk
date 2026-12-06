# Projektkarte

- Gemeinsame Website und Navigation → `examples/playground.jsx`, Layoutregeln in `examples/AGENTS.md`
- Shared website design system → pinned npm dependency `@tobiasoberpaul/design-system`; integration and ownership in `docs/DEVELOPMENT.md#shared-design-system`.
- Motion-Controller und Tokens → `src/transitions/`, `src/core/` und `src/styles/motion.css`
- Regressionstests → `tests/`
- Website und Repo-Entwicklung → `docs/DEVELOPMENT.md`
- MDX-Seiten und öffentliche Routen → `examples/docs/`, `examples/routes.js`
- Gemeinsame Icon-Beispiele für beide Provider → `examples/icon-examples.jsx`
- Performance und Analytics → AIP, Start mit `npm run analytics` (Node.js 22.13+), lokale Erfassung über `.codex/hooks.json`; bisheriger Projektstarter unter `context-starter/`
- MDK-MCP → `ai/` für Tools und stdio, `supabase/functions/mcp/` für HTTP, Setup in `docs/AI_INTEGRATION.md`
- MDK-Integrationsskill für Anwendungsprojekte → `skills/mdk-integration/SKILL.md`, Installation in `docs/AI_INTEGRATION.md`
- MDK-Release → `.agents/skills/mdk-release/SKILL.md` für npm, Doku, Website und MCP
