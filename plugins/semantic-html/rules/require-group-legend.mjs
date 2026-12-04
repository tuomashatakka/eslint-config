/**
 * @fileoverview Require a `<fieldset>` and `<legend>` around radio and checkbox groups. The legend
 * is the group's accessible name; without it assistive technology never announces the question.
 * @author tuomashatakka
 */
import { hasAncestor, tagName } from '../utils.mjs'


const GROUPING = new Set([ 'radio', 'checkbox' ])


function groupKey (node, type, name) {
  return `${type}:${name}`
}


function inLabelledGroup (node) {
  return hasAncestor(node, ancestor =>
    tagName(ancestor) === 'fieldset' &&
    (ancestor.children || []).some(child => child.type === 'Tag' && tagName(child) === 'legend'))
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Require fieldset and legend around radio and checkbox groups',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      groupLegend: '`{{ type }}` group "{{ name }}" has no `<fieldset>` + `<legend>`. Assistive technology cannot announce the question that the options answer.',
    },
  },
  create (context) {
    const groups = new Map()

    return {
      Tag (node) {
        if (tagName(node) !== 'input')
          return

        const type = (node.attributes.find(attribute => attribute.key.value === 'type')?.value?.value || '').toLowerCase()

        if (!GROUPING.has(type))
          return

        const name = node.attributes.find(attribute => attribute.key.value === 'name')?.value?.value

        if (!name)
          return

        const key   = groupKey(node, type, name)
        const group = groups.get(key) || { nodes: [], named: false }

        group.nodes.push(node)
        group.named ||= inLabelledGroup(node)
        groups.set(key, group)
      },
      'Program:exit' () {
        for (const [ key, group ] of groups) {
          if (group.nodes.length < 2 || group.named)
            continue

          const [ type, name ] = key.split(/:(.*)/s)

          context.report({
            node:      group.nodes[0],
            messageId: 'groupLegend',
            data:      { type, name },
          })
        }
      },
    }
  },
}
