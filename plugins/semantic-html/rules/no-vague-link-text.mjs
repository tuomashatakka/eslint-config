/**
 * @fileoverview Disallow vague link text such as "click here" and "read more". Link text has to
 * describe the destination when read out of context in a screen reader's links list.
 * @author tuomashatakka
 */
import { getAttributeValue, tagName, textContent } from '../utils.mjs'


const VAGUE = /^(?:click|tap|press)(?:\s+(?:here|this))?$|^(?:here|link|more|read more|learn more|continue reading|details|this link|this page)$/


function normalize (text) {
  return text.toLowerCase().replace(/[\s.!?…:;-]+/g, ' ')
    .trim()
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow vague link text such as click here or read more',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      vagueLink: 'Link text "{{ text }}" means nothing out of context. Describe the destination instead, e.g. "Download the 2026 report".',
    },
  },
  create (context) {
    return {
      Tag (node) {
        if (tagName(node) !== 'a' || getAttributeValue(node, 'href') === undefined)
          return

        if (getAttributeValue(node, 'aria-label'))
          return

        const text = normalize(textContent(node))

        if (!VAGUE.test(text))
          return

        context.report({ node, messageId: 'vagueLink', data: { text: textContent(node).trim() }})
      },
    }
  },
}
