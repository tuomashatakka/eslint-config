/**
 * @fileoverview Disallow `aria-label`/`aria-labelledby` on generic elements. Naming is not allowed
 * on the generic role, so the label is ignored; use a semantic element or give the element a role.
 * @author tuomashatakka
 */
import { getAttributeValue, tagName } from '../utils.mjs'


const GENERIC = new Set([ 'b', 'div', 'i', 'p', 's', 'small', 'span', 'u' ])

const NAMING = [ 'aria-label', 'aria-labelledby' ]


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow aria-label on elements with no role',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      namingGeneric: '`{{ attribute }}` on `<{{ tag }}>` has no effect: naming is not allowed on the generic role. Use a semantic element, visible text, or add a real `role`.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        const name = tagName(node)

        if (!GENERIC.has(name) || getAttributeValue(node, 'role'))
          return

        const attribute = NAMING.find(attribute => {
          const value = getAttributeValue(node, attribute)
          return value !== undefined && value.trim() !== ''
        })

        if (attribute)
          context.report({
            node,
            messageId: 'namingGeneric',
            data:      { attribute, tag: name },
          })
      },
    }
  },
}
