# Shared website layout

Keep shared page layout consistent across Home, Documentation, Examples (both providers), and Code playground. Use shared components and layout tokens as the source of truth. For header, spacing, viewport, or scrolling changes, check every view at desktop and mobile widths. Scrolling content must reach behind the floating header to the viewport top. Reserve initial header spacing inside the scroll content. Preserve deliberate differences such as the full-width code playground and non-scrolling Home.

Use the pinned `@tobiasoberpaul/design-system` package for shared tokens, plain shadcn/ui primitives and common shell rules. `page-spacing.css` imports the shared spacing source; the site build resolves it into deployable CSS. Keep motion-specific adapters, examples and provider behavior local. Use `page-header.jsx` for shared page headings.
Use `--site-workspace-width` for the header and workspace bounds. Reading content has its own width token.
Keep page content in `docs/*.mdx` and public paths in `routes.js`. Resolve interactive assets from the site root so nested routes and GitHub Pages subpaths work.
In the AI integration guide, keep Back as the first TOC link and visible while the compact rail scrolls.

Use Motion Development Kit as the product name in page titles and the desktop home link. Use MDK for the visible home link below 768px and keep its full accessible name.

Keep the settings panel fixed to the full viewport height above the site header. Keep its portaled select menus above the panel and provide a close control inside it.
Raise an example provider iframe above the shell header and provider switch for the lifetime of its modal overlay or notification, including exit. Keep the gallery background transparent while the frame is raised so shell controls remain visible outside the overlay surface. Use width-only Grow from the right edge for the right-side panels and reveal complete settings cards as content groups.

# Website motion source

All website animations must use the MDK controllers and shared tokens, including navigation, settings, and decorative transitions. Do not introduce independent CSS or JavaScript animation recipes. Preserve reversal, overshoot settings, and reduced-motion behavior.

Share icon examples between providers. Their property tracks use MDK's internal transition controller and shared content timing. Keep the button geometry stable when disclosure details enter and exit.

Use ProductHeader for the website header. Shared header typography, dimensions, line widths and colors belong only to the DS header stylesheet. Keep local CSS limited to product content and motion integrations. Check cross-consumer parity after changing shared header integration.

Use the shared DocumentationToc for documentation navigation. Keep section content and MDK routing local, but do not copy marker animation, tracking or rail styles. The shared data-ds-reader layout handles header/rail space and responsive reading bounds.

website-content.css forwards canonical DS typography, prose, code panels, gallery chrome and control groups. Load it after local layout CSS in shell and provider frames. MDX uses the DS CodeBlock; the HTML code preview imports shared tokens and control recipes. Preserve provider-specific demonstrations, but keep their surrounding chrome shared.

ProductHeader owns the shared theme switch. Initialize the site configuration from preferredTheme and pass its theme/onThemeChange props so provider frames and the code preview follow the saved theme or the shared dark default. Keep theme-init.js before styles in the document head.

ProductHeader owns the reduced-motion control as well. Initialize effective reduction through preferredReducedMotion and report header changes to the existing settings/controller bridge. Home and reader entries use the shared MDK content reveal. Do not add a second local OS/storage preference implementation.
