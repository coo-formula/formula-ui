# formula-ui

Shared design for Formula tools (the Leadership OS look): dark theme and tokens, shadcn components on Base UI, page layout pieces.

`dist/` (compiled JS + types) is committed, so apps install it without a build step. After editing `src/`, run `npm run build` and commit `dist/` too.

## Use in an app (React 19 + Vite + Tailwind 4)

```sh
npm i https://codeload.github.com/coo-formula/formula-ui/tar.gz/refs/tags/v0.1.0
```

Install the peer dependencies listed in `package.json` (npm does it automatically).

```css
/* src/index.css */
@import "formula-ui/theme.css";
@font-face { font-family: 'RF Dewi Expanded'; src: url('./assets/fonts/RFDewiExpanded-Bold.ttf'); font-weight: 700; }
```

```tsx
import { Button } from 'formula-ui/ui/button'
import { PageHeader, Panel, EditorPanel } from 'formula-ui/layout'
import { cn } from 'formula-ui/utils'
import { AppShell, type NavItem } from 'formula-ui/shell'   // sidebar + tabs + phone bar (needs react-router-dom)
import { Inline, NumInline } from 'formula-ui/controls'   // inline editing
```

The heading font RF Dewi Expanded is licensed and is not in this repo; each app ships its own files.

## Change the design

Edit here, commit, tag a new version (`v0.1.1`), then bump the tag in each app's `package.json` and run `npm i`.
