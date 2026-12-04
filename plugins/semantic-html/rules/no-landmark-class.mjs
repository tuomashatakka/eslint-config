/**
 * @fileoverview Disallow landmark names expressed only as classes on generic elements.
 * `<div class="header">` creates no banner landmark; `<header>` does.
 * @author tuomashatakka
 */
import { classTokens, getAttributeValue, tagName } from '../utils.mjs'


const LANDMARKS = {
  article:    'article',
  aside:      'aside',
  footer:     'footer',
  header:     'header',
  main:       'main',
  nav:        'nav',
  navigation: 'nav',
  search:     'search',
  section:    'section',
  sidebar:    'aside',
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow landmark names used as classes on generic elements',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      landmarkClass: '`<{{ tag }} class="{{ token }}">` looks like a landmark, but classes create no semantics. Use `<{{ element }}>` instead.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        const name = tagName(node)

        if (name !== 'div' && name !== 'span')
          return

        if (getAttributeValue(node, 'role'))
          return

        for (const token of classTokens(node)) {
          const element = LANDMARKS[token.toLowerCase()]

          if (!element)
            continue

          context.report({
            node,
            messageId: 'landmarkClass',
            data:      { tag: name, token, element },
          })
          break
        }
      },
    }
  },
}
