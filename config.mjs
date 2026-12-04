import { defineConfig } from 'eslint/config'
import css from '@eslint/css'
import stylistic from '@stylistic/eslint-plugin'
import eslintReact from '@eslint-react/eslint-plugin'
import importPlugin from 'eslint-plugin-import-x'
import unicorn from 'eslint-plugin-unicorn'
import cssicorn from 'eslint-cssicorn'
import html from '@html-eslint/eslint-plugin'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import noInlineMultilineTypesPlugin from './plugins/no-inline-types/index.mjs'
import whitespacedPlugin from './plugins/whitespaced/index.mjs'
import omitPlugin from './plugins/omit/index.mjs'
import reactStrictPlugin from './plugins/react-strict/index.mjs'
import orderedPlugin from './plugins/ordered/index.mjs'
import cssStrictPlugin from './plugins/css-strict/index.mjs'
import semanticHtmlPlugin from './plugins/semantic-html/index.mjs'
import { rules, cssRules, htmlRules } from './rules.mjs'


const scriptFiles = [ '**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}' ]

const plugins = {
  '@eslint-react':      eslintReact,
  'import':             importPlugin,
  '@stylistic':         stylistic,
  '@typescript-eslint': tseslint.plugin,
  'unicorn':            unicorn,
  'omit':               omitPlugin,
  'no-inline-types':    noInlineMultilineTypesPlugin,
  'whitespaced':        whitespacedPlugin,
  'react-strict':       reactStrictPlugin,
  'ordered':            orderedPlugin,
}

const cssPlugins = {
  'css':         css,
  'unicorn':     unicorn,
  'cssicorn':    cssicorn,
  'css-strict':  cssStrictPlugin,
  'whitespaced': whitespacedPlugin,
}

const htmlPlugins = {
  'html':          html,
  'semantic-html': semanticHtmlPlugin,
}


export { rules, cssRules, htmlRules }

/**
 * Flat config object for JavaScript and TypeScript files
 * @type {import('eslint').Linter.Config}
 */
export const baseConfig = {
  name:            '@tuomashatakka/eslint-config/base',
  files:           scriptFiles,
  languageOptions: {
    sourceType:    'module',
    ecmaVersion:   'latest',
    parserOptions: { ecmaFeatures: { jsx: true }},
    globals:       { ...globals.browser, ...globals.node },
  },
  settings: {
    'import/internal-regex': '^@/(.+)',
  },
  ignores: [ '**/node_modules/**' ],
  plugins,
  rules,
}

/**
 * Flat config object for CSS files, linted with the `css/css` language from @eslint/css
 * @type {import('eslint').Linter.Config}
 */
export const cssConfig = {
  name:     '@tuomashatakka/eslint-config/css',
  files:    [ '**/*.css' ],
  language: 'css/css',
  plugins:  cssPlugins,
  rules:    cssRules,
}

/**
 * Flat config object for HTML files, linted with the `html/html` language from @html-eslint
 * @type {import('eslint').Linter.Config}
 */
export const htmlConfig = {
  name:     '@tuomashatakka/eslint-config/html',
  files:    [ '**/*.html' ],
  language: 'html/html',
  plugins:  htmlPlugins,
  rules:    htmlRules,
}

/**
 * Full config: typescript-eslint recommended (scoped to script files), `baseConfig`, `cssConfig` and `htmlConfig`
 * @type {import('eslint').Linter.Config[]}
 */
export const config = defineConfig([
  {
    name:    '@tuomashatakka/eslint-config/typescript',
    files:   scriptFiles,
    extends: [ tseslint.configs.recommended ],
  },
  baseConfig,
  cssConfig,
  htmlConfig,
])


export default config
