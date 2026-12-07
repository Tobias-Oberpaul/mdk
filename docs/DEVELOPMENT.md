# Repository development

## Run locally

```sh
npm install
npm run dev
```

Open the [local website](http://127.0.0.1:4173/).

## Publish the website

```sh
npm ci
npm run build:site
```

Upload the contents of `site/` to a static host, or configure its build command
as `npm run build:site` and publish directory as `site`. The site includes
Examples, Code playground and Documentation. Subdirectory hosting works without
route rewrites. Preview the generated site locally at
[the static build](http://127.0.0.1:4173/site/) while the dev server is running.

The build renders the MDX files in `examples/docs/` to HTML at `/`, `/examples/`, `/examples/db/`, `/docs/`, `/docs/ai/` and `/playground/`. The shared React shell adds navigation and interactive demos. The published site also includes `docs/LIBRARY.md` for tools that prefer Markdown.

GitHub Pages is deployed by `.github/workflows/pages.yml` on every push to
`main`. Set **Settings → Pages → Source → GitHub Actions** in the repository.
Website: https://tobias-oberpaul.github.io/mdk/

- **Examples:** switch between DB React and shadcn/ui, light/dark mode, reduced
  motion, duration, progression gap and overshoot; scrub real animation frames.
- **Code playground:** edit HTML with live preview. Define
  motion in code through attributes/classes or direct factories. Drafts are
  stored locally. Exported HTML references the running library server.

```sh
npm run build           # TypeScript library and CSS → dist/
npm run build:examples  # Both component integrations and playground shell
```

The DB integration uses installed DB component/theme packages. Optional licensed
DB Neo/icon assets require locally configured `ASSET_PASSWORD` and
`ASSET_INIT_VECTOR`; they are not included in this repository. The examples use
fallback icons where applicable. Keep credentials in ignored local environment
files.

Generated builds, dependencies and local visual-check output are ignored by Git.

## Shared design system

Website primitives, semantic light/dark palettes, page spacing and common reader/header rules come from the pinned `@tobiasoberpaul/design-system` package. The package source is maintained in [the design-system repository](https://github.com/Tobias-Oberpaul/design-system). Update the dependency and lockfile, rebuild, and check Home, Documentation, both example providers and the code playground at desktop and mobile widths. MDK core has no design-system dependency: this is a development dependency for the website and examples only.

Motion-specific dialog, sheet, menu and toast adapters remain in `examples/shadcn/components/ui/`; their MDK integration is product behavior. Plain shared primitives import package subpaths such as `@tobiasoberpaul/design-system/ui/button`. The site builder inlines shared shell CSS and copies shared spacing into the published tree so deployed pages never depend on node_modules paths.

## AI coding clients

The read-only MDK MCP server shares the guide, built API declarations, tokens and integration examples with compatible AI clients. The public server runs on Supabase over Streamable HTTP. For local development, run `npm run build` and use the stdio adapter. See [AI integration setup and deployment](AI_INTEGRATION.md). Portable integration rules are in `ai/INSTRUCTIONS.md`.

The website header uses the shared ProductHeader component and its canonical product-header.css. Do not add local header height, font, navigation border or spacing overrides. The explicit DS test:header command compares actual consumer URLs at multiple widths and themes, including border pixels. MDK supplies content and its overlay mode; common geometry remains in the DS.

`examples/product-header.css` forwards the package stylesheet during local development. The public site builder copies the actual shared CSS to that published path, after product layout styles. The shadcn build also resolves the package's plain component CSS and tokens before generating application utilities; shared primitives no longer rely on a utility scan for their appearance.

Documentation and AI integration pages use DocumentationToc from the design-system package. examples/documentation.jsx supplies content refs and sections, while examples/documentation-toc.css forwards the canonical reader styles. Keep Back as a real link through backLink so SPA routing and modified-click navigation remain supported. Marker animation and active tracking are not copied into this repository.

Shared content styles are copied from website-content.css after layout styles in every shell and provider frame. Documentation uses ds-prose and the React CodeBlock component; galleries use shared example chrome while demonstrated provider components keep their own skin. The code preview uses shared tokens and the same control dimensions. Compare all public routes with the DS test:website command and exercise settings, provider switching and motion overlays.

The DB provider build omits font-face declarations whose optional licensed files are absent, allowing its declared system and standard-icon fallbacks without broken requests. Available official assets are preserved.

The code-preview helper applies shared ds-button, ds-card and ds-preview-surface classes at its integration boundary. Its local CSS owns placement and sizing only; the editable example remains focused on motion markup.

Agent workflow support is limited to project knowledge and handoffs. The former measurement hooks, dependency, dashboard and starter integrations have been removed; existing local measurements are retained.

The shared header owns color-theme switching and storage. Without a saved choice, the site defaults to dark regardless of the OS color scheme. The site initializes config.theme from the DS preferredTheme resolver and keeps providers synchronized through the header callback. The shadcn build emits the shared head initializer as theme-init.js; public and local entry pages load it before styles.

The shared header now owns reduced-motion preference and persistence. Its effective value drives config.reduced, provider settings and the code preview. Existing MDK example controllers remain specialized; page entries use the shared useMdkReveal adapter. Header and footer repository promotions are removed from the website family.

Gallery and code-playground entries use the same shared MDK reveal as the home and documentation views. Route changes select disjoint visible groups; hidden provider canvases are excluded.
