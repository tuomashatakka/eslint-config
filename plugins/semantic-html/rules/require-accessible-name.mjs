/**
 * @fileoverview Require an accessible name on buttons and links. Icon-only controls are announced
 * as "button" or "link" with nothing else when no text, aria-label or labelledby exists.
 * @author tuomashatakka
 */
import { descendants, getAttributeValue, tagName, textContent } from '../utils.mjs'


const NAMED_ELEMENTS = new Set([ 'a', 'button' ])


function isNamed (node) {
  for (const attribute of [ 'aria-label', 'aria-labelledby', 'title' ]) {
    const value = getAttributeValue(node, attribute)

    if (value && value.trim())
      return true
  }

  if (textContent(node).trim())
    return true

  return descendants(node).some(child => {
    const name = tagName(child)

    if (name === 'img')
      return Boolean((getAttributeValue(child, 'alt') || '').trim())

    return name === 'title' && Boolean(textContent(child).trim())
  })
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Require an accessible name on buttons and links',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      accessibleName: '`<{{ tag }}>` has no accessible name. Add visible text, `aria-label`, or `aria-labelledby`; for icon buttons, hide the icon with `aria-hidden="true"` and add a label.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        const name = tagName(node)

        if (!NAMED_ELEMENTS.has(name))
          return

        if (name === 'a' && getAttributeValue(node, 'href') === undefined)
          return

        if (isNamed(node))
          return

        context.report({ node, messageId: 'accessibleName', data: { tag: name }})
      },
    }
  },
}
