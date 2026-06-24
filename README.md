# ArcOne Design System — POC (React + TypeScript)

React + TypeScript implementation of the **Arc One Design System (From ArcOne) V3.1**
component library, structured to be linked back to Figma via **Code Connect**.

Figma source: [Arc One Design System From ArcOne V3.1](https://www.figma.com/design/vnwruLsx9pjZxyc8YCARZU/Arc-One-Design-System-From-ArcOne--V3.1)

## Components

| Component | Source | Description |
|-----------|--------|-------------|
| Breadcrumbs | [`src/components/Breadcrumbs`](src/components/Breadcrumbs/Breadcrumbs.tsx) | Hierarchical navigation trail |
| Banner / Alert | [`src/components/Banner`](src/components/Banner/Banner.tsx) | Inline contextual feedback (info/success/warning/danger) |
| Button | [`src/components/Button`](src/components/Button/Button.tsx) | Action control with variants, sizes, loading |
| Card | [`src/components/Card`](src/components/Card/Card.tsx) | Surface container (elevated/outlined/filled) |
| Chip | [`src/components/Chip`](src/components/Chip/Chip.tsx) | Compact tag / filter / selection |
| Divider | [`src/components/Divider`](src/components/Divider/Divider.tsx) | Visual separator (horizontal/vertical, labeled) |
| Forms & Input | [`src/components/Input`](src/components/Input/Input.tsx) | Labelled text field with validation states |
| Navigation | [`src/components/Navigation`](src/components/Navigation/Navigation.tsx) | Primary nav bar / rail |
| Pagination | [`src/components/Pagination`](src/components/Pagination/Pagination.tsx) | Page navigation control |
| Scroll bar | [`src/components/Scrollbar`](src/components/Scrollbar/Scrollbar.tsx) | Themed scroll container |
| Tabs | [`src/components/Tabs`](src/components/Tabs/Tabs.tsx) | Switch between related views |
| Tooltips | [`src/components/Tooltip`](src/components/Tooltip/Tooltip.tsx) | Contextual hint on hover/focus |
| Progress Bar | [`src/components/ProgressBar`](src/components/ProgressBar/ProgressBar.tsx) | Determinate/indeterminate progress |

## Getting started

```bash
npm install
npm run dev        # local playground (Vite)
npm run build      # type-check + bundle to dist/
npm run typecheck  # types only
```

## Usage

```tsx
import { Button, Banner, Tabs } from "arcone-design-system";

export function Example() {
  return (
    <>
      <Banner status="success" title="Saved">Your changes are live.</Banner>
      <Button variant="primary" size="md">Continue</Button>
    </>
  );
}
```

Design tokens live in [`src/tokens.css`](src/tokens.css) as CSS custom properties
(`--arc-*`) and can be re-synced from Figma variables.

## Code Connect

This repo is set up for [Figma Code Connect](https://www.figma.com/code-connect-docs/).
Each component is mapped to its Figma node so designers see live code snippets in Dev Mode.

- Config: [`figma.config.json`](figma.config.json)
- Mappings: `src/components/**/*.figma.tsx`

To publish mappings locally (requires a Figma access token):

```bash
export FIGMA_ACCESS_TOKEN=...   # token with Code Connect write scope
npm run figma:connect           # figma connect publish
```

> Mappings in this POC were created via the Figma MCP Code Connect tooling.

## License

UNLICENSED — internal proof of concept.
