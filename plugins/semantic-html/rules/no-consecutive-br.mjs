/**
 * @fileoverview Disallow consecutive `<br>` elements used for spacing or fake paragraphs.
 * A `<br>` is a line break inside phrasing content; space blocks with separate paragraphs and CSS.
 * @author tuomashatakka
 */
import { previousElement, tagName } from '../utils.mjs'


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow consecutive br elements used for spacing',
      category:    'Best Practices',
      recommended: true,
    },
    schema:   [],
    messages: {
      consecutiveBr: 'Consecutive `<br>` elements fake paragraph spacing. Use separate `<p>` elements and CSS `margin`/`gap` instead.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        if (tagName(node) !== 'br')
          return

        const previous = previousElement(node)

        if (previous && tagName(previous) === 'br')
          context.report({ node, messageId: 'consecutiveBr' })
      },
    }
  },
}
