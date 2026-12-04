/**
 * @fileoverview Disallow buttons that navigate. Buttons act, links go places; script-driven
 * navigation on a button loses link affordances (middle-click, open in new tab, status bar).
 * @author tuomashatakka
 */
import { getAttributeValue, hasAncestor, tagName } from '../utils.mjs'


const NAVIGATION = /(?:window\.location|document\.location|\blocation\.(?:href|assign|replace)\b|window\.open\b|history\.pushState\b|router\.(?:push|navigate|replace)\b)/


function isButton (node) {
  const name = tagName(node)

  if (name === 'button')
    return true

  return name === 'input' && (/^(?:button|submit)$/).test((getAttributeValue(node, 'type') || '').toLowerCase())
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow buttons that navigate; use an anchor with href',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      navigatingButton: 'This `<button>` navigates. Use `<a href="{{ href }}">` instead so middle-click, open-in-new-tab and the status bar keep working.',
      nestedInLink:     '`<button>` inside `<a>` gives two conflicting controls. Use the anchor alone or move the action out of the link.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        if (!isButton(node))
          return

        if (hasAncestor(node, ancestor => tagName(ancestor) === 'a' && getAttributeValue(ancestor, 'href') !== undefined)) {
          context.report({ node, messageId: 'nestedInLink' })
          return
        }

        const handler = getAttributeValue(node, 'onclick')

        if (!handler || !NAVIGATION.test(handler))
          return

        const destination = handler.match(/(['"`])((?:\/|https?:)[^'"`]*)\1/)

        context.report({
          node,
          messageId: 'navigatingButton',
          data:      { href: destination ? destination[2] : '/path' },
        })
      },
    }
  },
}
