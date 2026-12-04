/**
 * @fileoverview Disallow tables used for page layout. Tables imply row/column relationships;
 * layout belongs to CSS grid or flex on semantic containers.
 * @author tuomashatakka
 */
import { classTokens, descendants, getAttributeValue, tagName } from '../utils.mjs'


const LAYOUT_CLASS = /^(?:layout|layout-table|page-layout|grid|wrapper)$/

const BLOCK_CHILDREN = new Set([
  'article',
  'aside',
  'div',
  'figure',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'main',
  'nav',
  'ol',
  'section',
  'table',
  'ul',
])


function hasDataStructure (table) {
  return descendants(table).some(child => [ 'caption', 'th', 'thead' ].includes(tagName(child)))
}


function hasBlockCell (table) {
  return descendants(table)
    .filter(child => tagName(child) === 'td')
    .some(cell => descendants(cell).some(child => BLOCK_CHILDREN.has(tagName(child))))
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow tables used for layout',
      category:    'Best Practices',
      recommended: true,
    },
    schema:   [],
    messages: {
      layoutTable: 'This `<table>` looks like layout: it has `role="presentation"`, a layout-style class, or block content directly inside a cell. Use CSS grid or flex on semantic containers.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        if (tagName(node) !== 'table')
          return

        const role      = (getAttributeValue(node, 'role') || '').toLowerCase()
        const className = classTokens(node).some(token => LAYOUT_CLASS.test(token.toLowerCase()))

        if (role !== 'presentation' && role !== 'none' && !className && (hasDataStructure(node) || !hasBlockCell(node)))
          return

        context.report({ node, messageId: 'layoutTable' })
      },
    }
  },
}
