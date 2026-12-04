/**
 * @fileoverview Disallow pointer and keyboard event handlers on non-interactive elements.
 * `<div onclick>` has no role, no focus and no Enter/Space activation; use a native control.
 * @author tuomashatakka
 */
import { NON_INTERACTIVE, isInteractiveHandler, tagName } from '../utils.mjs'


const REPLACEMENT = '<button type="button">'


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow event handlers on non-interactive elements; use native controls instead',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      nonInteractive: '`<{{ tag }}>` is not interactive, so `{{ event }}` is unreachable by keyboard and assistive technology. Use {{ replacement }} and style that instead.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        const name = tagName(node)

        if (!NON_INTERACTIVE.has(name))
          return

        for (const attribute of node.attributes) {
          const key = attribute.key.value.toLowerCase()

          if (!isInteractiveHandler(key))
            continue

          context.report({
            node:      attribute,
            messageId: 'nonInteractive',
            data:      { tag: name, event: key, replacement: REPLACEMENT },
          })
        }
      },
    }
  },
}
