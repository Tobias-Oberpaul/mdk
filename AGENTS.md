# Motion steering

Use English by default for product UI and documentation.

Every visible part of an entering or exiting view must participate in its transition. Include headings, labels, icons, controls, dividers, and content rows when defining reveal and outgoing targets. Keep related elements such as a title and its back button in the same motion group.

Preserve the motion behavior's existing recipe, progression settings, and reduced-motion handling. When a view changes, verify the visible elements in both directions.

# MDK library principles

- Treat a concrete integration issue as a reproduction. Identify the general capability or invariant before changing the library API.
- Keep MDK independent of frameworks, component libraries, and consumers. Express reusable behavior through platform primitives and explicit contracts. Keep provider-specific selectors, event wiring, and workarounds in the integration or its example.
- Add a core capability only when it applies to a class of components or layouts. Verify it in materially different configurations and preserve existing defaults unless a change is explicitly requested.
- Use `$mdk-release` for every MDK npm release. Keep package documentation, public website and hosted MCP aligned with the release.
- Check public exports, declarative behaviors, CSS tokens and the packed files against the supported API. When retiring a feature, document the migration and remove stale build artifacts and public references.

# Projektwissen und Arbeitspakete

- Vor Änderungen die lokalen `AGENTS.md` entlang der betroffenen Pfade lesen. Dauerhafte Entscheidungen, Invarianten und Prüfschritte im selben Arbeitsschritt im engsten passenden Ordner festhalten.
- Bei unklarer Zuständigkeit `INHALT.md` lesen. Neue, verschobene oder entfernte Einstiegspunkte in der passenden Karte mitpflegen.
- Eigenständige Pakete in einem frischen Chat bearbeiten. Bei längeren Paketen am geprüften Zwischenstand früh einen Wechsel vorschlagen, sobald eine kurze Übergabe reicht. Für eine angeforderte Übergabe `$resume-work` verwenden.
- Before handing off to a new chat, commit the latest project work and push the branch. Verify that the remote branch contains the handoff commit, and include the branch and commit SHA in the handoff. If the push fails, report the blocker before switching chats.

