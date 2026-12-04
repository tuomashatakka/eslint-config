/**
 * @fileoverview Prefer meaningful text-level elements over presentational ones. `<b>` and `<i>`
 * carry no importance or emphasis into assistive technology; `<strong>` and `<em>` do.
 * @author tuomashatakka
 */
import { tagName } from '../utils.mjs'


const REPLACEMENTS = {
  b: 'strong',
  i: 'em',
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Prefer strong and em over presentational b and i',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      semanticText: '`<{{ tag }}>` is presentational. Use `<{{ replacement }}>` for importance or emphasis; keep `<{{ tag }}>` only for a narrow typographic convention.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        const name        = tagName(node)
        const replacement = REPLACEMENTS[name]

        if (!replacement)
          return

        context.report({
          node,
          messageId: 'semanticText',
          data:      { tag: name, replacement },
        })
      },
    }
  },
}
