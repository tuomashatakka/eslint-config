/**
 * @fileoverview Require every `<section>` to be named by a heading. A section without a heading
 * is a styling box, not a region; use a `<div>` or add an `<h2>`–`<h6>`.
 * @author tuomashatakka
 */
import { hasOwnHeading, tagName } from '../utils.mjs'


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Require a heading inside every section',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      sectionHeading: '`<section>` has no heading, so it exposes no name to assistive technology. Add an `<h2>`–`<h6>` or use `<div>` if this is only a styling wrapper.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        if (tagName(node) !== 'section' || hasOwnHeading(node))
          return

        context.report({ node, messageId: 'sectionHeading' })
      },
    }
  },
}
