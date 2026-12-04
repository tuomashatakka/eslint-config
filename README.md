# @tuomashatakka/eslint-config

Opinionated ESLint flat config for TypeScript, React, JSX, CSS and HTML projects. Bundles seven in-house plugins (`whitespaced`, `omit`, `no-inline-types`, `react-strict`, `ordered`, `css-strict`, `semantic-html`) on top of `@eslint-react`, `@stylistic`, `typescript-eslint`, `eslint-plugin-unicorn`, `eslint-cssicorn`, `@eslint/css` and `@html-eslint`.

Requires ESLint 10.4+ and Node 22.15+ (or 23.5+).

### TypeScript 7

TypeScript 7 (the native compiler) no longer ships the JavaScript compiler API that `typescript-eslint` and `@eslint-react` load. Projects can still install `typescript@7` for `tsc`: when `typescript` resolves to 7.x, the config registers a Node resolution hook (`typescript-compat.mjs`) that serves the TypeScript 6 API from `@typescript/typescript6` to the lint stack. Projects on TypeScript ≤ 6 are untouched, and `typescript` is an optional peer dependency.

## Installation

```bash
npm install --save-dev @tuomashatakka/eslint-config
```

## Usage

Create `eslint.config.mjs` in your project root.

### Use the full config

Lints `**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}`, `**/*.css` and `**/*.html`.

```js
import config from '@tuomashatakka/eslint-config'

export default config
```

### Extend or override

```js
import { defineConfig } from 'eslint/config'
import { baseConfig, cssConfig, htmlConfig, rules } from '@tuomashatakka/eslint-config'

export default defineConfig([
  baseConfig,
  cssConfig,
  htmlConfig,
  {
    files: [ '**/*.{ts,tsx}' ],
    rules: {
      ...rules,
      'no-console': 'off',
    },
  },
  {
    files:           [ '**/*.css' ],
    languageOptions: { tolerant: true }, // e.g. Tailwind / PostCSS at-rules
    rules:           { 'css/no-invalid-at-rules': 'off' },
  },
])
```

### Use only the rules

```js
import { rules, cssRules, htmlRules } from '@tuomashatakka/eslint-config'

export default [{ rules }]
```

### Use a single plugin

```js
import ordered from '@tuomashatakka/eslint-config/plugins/ordered'

export default [{ plugins: { ordered }, rules: { 'ordered/top-level-definitions': 'warn' } }]
```

## Exports

| Export | Type | Description |
| --- | --- | --- |
| `config` (default) | `Linter.Config[]` | typescript-eslint recommended (script files only), `baseConfig`, `cssConfig` and `htmlConfig`. |
| `baseConfig` | `Linter.Config` | Plugins, language options and `rules` for JS/TS files. |
| `cssConfig` | `Linter.Config` | `css/css` language, CSS plugins and `cssRules` for `.css` files. |
| `htmlConfig` | `Linter.Config` | `html/html` language, HTML plugins and `htmlRules` for `.html` files. |
| `rules` | `Linter.RulesRecord` | Rule map for JS/TS files. |
| `cssRules` | `Linter.RulesRecord` | Rule map for CSS files. |
| `htmlRules` | `Linter.RulesRecord` | Rule map for HTML files. |
| `./rules` | | `rules` (default), `cssRules` and `htmlRules`. |
| `./plugins/*` | `ESLint.Plugin` | Each local plugin, e.g. `./plugins/semantic-html`. |

Type declarations ship as `.d.mts` next to each entry and are wired through the `exports` map.

## Rules configuration

Override any rule the same way you would override a standard ESLint rule.

### `ordered/top-level-definitions`

Enforces the order of top-level module definitions: constants, then type definitions (`type`, `interface`), then classes, then functions. `export`/`export default` wrappers are looked through, `const fn = () => {}` counts as a function, `const Foo = class {}` as a class and `enum` as a constant. Statements that are none of these (side effects, re-exports) are ignored. Safe adjacent definitions are auto-fixed; moves across other statements or comments remain warnings.

| Option | Type | Default | Effect |
| --- | --- | --- | --- |
| `order` | `('constant' \| 'type' \| 'class' \| 'function')[]` | `['constant', 'type', 'class', 'function']` | Group order. |
| `respectDependencies` | boolean | `true` | Exempt constants whose initializer eagerly references a class or function-valued binding (`const store = new Store()`, `const run = compose(fn)`). Moving those above their dependency would throw a TDZ error at module evaluation. |

### `css-strict/*`

Formatting and structure rules for CSS files, mirroring the JS conventions (`padded-blocks`, `padding-line-between-statements`, `space-before-blocks`, `key-spacing`, `indent`, `eol-last`).

| Rule | Fixable | Description |
| --- | --- | --- |
| `css-strict/block-padding` | yes | Exactly `rootPadding` blank lines between top-level blocks and `nestedPadding` between nested rules; 0 to `nestedPadding` between consecutive declarations; no blank lines at block edges, file start, or after the final newline. Every rule and declaration starts on its own line, closing braces too. |
| `css-strict/block-spacing` | yes | Exactly one space before `{`. |
| `css-strict/declaration-spacing` | yes | No space before `:`; one space after by default, or aligned padding when `alignedValues: true` (multi-line values allowed). |
| `css-strict/indent` | yes | `size` spaces per nesting level for rules, at-rules, declarations, continuation selectors and closing braces. |
| `css-strict/prefer-nesting` | no | A top-level rule whose selector extends another top-level rule's selector (`.card:hover`, `.card .title`, `.card > .body`) must be nested inside that rule (`&:hover`, `.title`, `> .body`). A top-level `@media`/`@container`/`@supports`/`@starting-style` that only styles one rule must be nested inside it. |

| Rule | Option | Type | Default |
| --- | --- | --- | --- |
| `block-padding` | `rootPadding` | integer | `2` |
| `block-padding` | `nestedPadding` | integer | `1` |
| `block-padding` | `indent` | integer | `2` (indentation written by fixes) |
| `indent` | `size` | integer | `2` |
| `prefer-nesting` | `ignore` | string[] | `[':root', 'html', 'body', '*']` (never treated as parents) |
| `prefer-nesting` | `atRules` | boolean | `true` |
| `declaration-spacing` | `alignedValues` | boolean | `false` |

`cssConfig` also enables `@eslint/css` validity rules as errors (`no-invalid-*`, `no-duplicate-*`, `no-unmatchable-selectors`), `use-baseline` (`available: 'newly'`), `prefer-logical-properties`, `relative-font-units`, `selector-complexity`, `font-family-fallbacks`, `no-important`, `cssicorn` rules (`prefer-media-feature-range-syntax`, `no-deprecated-features`, `no-redundant-nested-style-rules`, `no-nesting-with-mixed-specificity`, `no-unscoped-nesting-selector`, `no-duplicate-selectors`, and more; moved out of unicorn in v79) and `unicorn/no-transition-all` as warnings. `css/no-invalid-properties` allows custom properties that are undefined in the current file, so tokens declared in another stylesheet can be used. Declarations containing unresolved variables skip value validation; property names and resolvable values remain checked.

### `semantic-html/*`

Semantic HTML rules following the [semantic-html-skill](https://github.com/tuomashatakka/semantic-html-skill) decision rules: native elements before divs, real semantics before ARIA, and the platform before JavaScript.

| Rule | Fixable | Description |
| --- | --- | --- |
| `semantic-html/no-aria-label-on-generic` | no | Disallows `aria-label`/`aria-labelledby` on generic elements (`div`, `span`, `p`, `b`, …) with no role, where naming is ignored. |
| `semantic-html/no-bullet-text` | no | Disallows bullet glyphs (`•`, `·`, …) used as fake list markers; use `<ul>` › `<li>`. |
| `semantic-html/no-consecutive-br` | no | Disallows consecutive `<br>` elements used for spacing; use separate `<p>` elements and CSS. |
| `semantic-html/no-empty-link` | no | Disallows `<a>` without `href`, or with `href="#"`/`javascript:`; use `<button>` when it acts. |
| `semantic-html/no-landmark-class` | no | Disallows landmark names used only as classes on generic elements (`<div class="nav">`); use `<nav>`, `<header>`, `<main>`, `<aside>`, `<footer>`. |
| `semantic-html/no-layout-table` | no | Disallows tables used for layout (`role="presentation"`, layout classes, or block content directly in a cell); use CSS grid or flex. |
| `semantic-html/no-nav-menu-role` | no | Disallows `menu`/`menubar` roles inside `<nav>`; site navigation is `<nav>` › `<ul>` › `<li>` › `<a>`. |
| `semantic-html/no-navigating-button` | no | Disallows buttons that navigate through script or sit inside a link; use `<a href>`. |
| `semantic-html/no-non-interactive-handler` | no | Disallows pointer/keyboard handlers on non-interactive elements such as `<div onclick>`; use a native control. |
| `semantic-html/no-role-native-element` | no | Disallows ARIA roles that duplicate a native element (`role="button"` on a div, `role="navigation"` on a div); use the element. |
| `semantic-html/no-vague-link-text` | no | Disallows vague link text such as "click here", "read more" or "here". |
| `semantic-html/prefer-input-type` | yes | Prefers `email`, `tel`, `url`, `date`, `number`, `password` and `search` input types over `type="text"` when the field name, id, placeholder or autocomplete says so. |
| `semantic-html/prefer-semantic-text` | no | Prefers `<strong>`/`<em>` over presentational `<b>`/`<i>`. |
| `semantic-html/require-accessible-name` | no | Requires visible text, `aria-label` or `aria-labelledby` on buttons and links. |
| `semantic-html/require-group-legend` | no | Requires `<fieldset>` + `<legend>` around named radio and checkbox groups. |
| `semantic-html/require-section-heading` | no | Requires a heading inside every `<section>`, or suggests `<div>` for a pure styling wrapper. |

`htmlConfig` also enables `@html-eslint` recommended rules (doctype, `lang`, title, meta charset/viewport/description, alt text, labels, button types, valid nesting, closing tags) and its accessibility rules (`no-nested-interactive`, `no-positive-tabindex`, `no-aria-hidden-on-focusable`, `no-redundant-role`, `no-invalid-role`, `no-skip-heading-levels`, `require-details-summary`, `svg-require-viewbox`) as errors or warnings, plus HTML formatting (`indent`, `attrs-newline`, `element-newline`, `quotes`, spacing).

### `whitespaced/aligned-assignments`

Vertically aligns `=` in adjacent JS/TS assignment blocks and aligns values after colons in consecutive CSS declaration runs within each block. CSS config enables this alongside `css-strict/declaration-spacing` with aligned values.

| Option | Type | Default | Effect |
| --- | --- | --- | --- |
| `blockSize` | integer | `2` | Minimum number of adjacent assignments before alignment applies. |
| `ignoreAdjacent` | boolean | `true` | Only align rows on consecutive lines. |
| `ignoreIfAssignmentsNotInBlock` | boolean | `true` | Split a group at every declaration-kind transition (`const` → `let`). Member assignments are wildcards and join any sub-block. |
| `alignTypes` | boolean | `false` | Also align type-annotation colons. |
| `ignoreTypesMismatch` | boolean | `true` | Skip colon alignment when only some rows have type annotations. |
| `alignMemberAssignments` | boolean | `true` | Include `obj.prop = …` lines in alignment blocks alongside `const`/`let`/`var`. |

### `omit/omit-unnecessary-parens-brackets`

Removes unnecessary parentheses, brackets, and braces. No options.

### `no-inline-types/no-inline-multiline-types`

Disallows inline multi-line `TSTypeLiteral` annotations; requires extraction to a named `type` or `interface`. No options.

### `react-strict/*`

| Rule | Description |
| --- | --- |
| `react-strict/jsx-prop-layout` | Enforces JSX prop ordering: `key`/`ref`, then `className`/`style`, then `data-`/`aria-`, then regular props, callbacks last. |
| `react-strict/no-complex-jsx-map` | Disallows complex `.map()` callbacks with inline logic inside JSX. |
| `react-strict/no-jsx-value-calculations` | Disallows value calculations and assignments inside JSX return blocks. |
| `react-strict/no-nested-divs` | Disallows nested `<div>` elements in favor of semantic HTML5 tags. |
| `react-strict/no-style-prop` | Disallows the inline `style` prop except in drag/drop interactions. |
| `react-strict/prefer-no-use-effect` | Discourages `useEffect` in favor of context, custom hooks, or event-driven patterns. |

### `unicorn/*`

The JS rule map enables `new-for-builtins` (replaces core `no-new-native-nonconstructor`), `no-new-array`, `prefer-number-properties`, `no-zero-fractions`, `empty-brace-spaces` and `consistent-class-member-order` (replaces the former `whitespaced/class-property-grouping`).

## Package structure

- `index.mjs` — entry point: registers the TypeScript 7 compatibility hook, then re-exports `config` (default), `baseConfig`, `cssConfig`, `htmlConfig`, `rules`, `cssRules`, `htmlRules` from `config.mjs`.
- `config.mjs` — the flat config objects.
- `typescript-compat.mjs` — redirects `typescript` to the TypeScript 6 API when it resolves to TypeScript 7+.
- `rules.mjs` — the rule maps.
- `plugins/` — local plugin sources, each with an `index.d.mts`.
- `test/` — fixtures (`*.valid.*` must lint clean, `*.invalid.*` list expected warnings), runner and type assertions.

## Scripts

```bash
npm run lint        # lint the config itself
npm run test        # run all fixture tests, then typecheck the declarations
npm run test:format # run --fix over the fixtures and report leftovers
npm run typecheck   # tsc over the .d.mts files and test/types.test.mts
```

## License

ISC
