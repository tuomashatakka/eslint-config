/**
 * @fileoverview Disallow links without a real destination. `<a href="#">` and `<a>` used as a
 * button are not links: they break middle-click, open-in-new-tab and the link role.
 * @author tuomashatakka
 */
import { getAttributeValue, tagName } from '../utils.mjs'


const PLACEHOLDER = /^(?:#|javascript:|about:blank$|)$/i


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow anchor elements without a real href',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      emptyLink: '`<a>` needs a real destination. A link with no `href` (or `href="#"`/`javascript:`) is a button: use `<button type="button">` instead.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        if (tagName(node) !== 'a')
          return

        const href = getAttributeValue(node, 'href')

        if (href !== undefined && !PLACEHOLDER.test(href.trim()))
          return

        context.report({ node, messageId: 'emptyLink' })
      },
    }
  },
}
