/**
 * @fileoverview Disallow bullet glyphs used as list markers. A `•` in a div is not a list: it has
 * no item count, no list role and no keyboard navigation. Use `<ul>` › `<li>`.
 * @author tuomashatakka
 */
const BULLET = /^\s*[•·▪◦‣⁃]\s+/

const SKIP_PARENTS = new Set([ 'code', 'li', 'pre', 'script', 'style', 'textarea' ])


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow bullet glyphs used as fake list markers',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      bulletText: 'A bullet glyph is not a list item. Use `<ul>` › `<li>` so the group and its item count are announced.',
    },
  },
  create (context) {
    return {
      Text (node) {
        if (!BULLET.test(node.value))
          return

        const parent = node.parent

        if (parent && parent.type === 'Tag' && SKIP_PARENTS.has(parent.name.toLowerCase()))
          return

        context.report({ node, messageId: 'bulletText' })
      },
    }
  },
}
