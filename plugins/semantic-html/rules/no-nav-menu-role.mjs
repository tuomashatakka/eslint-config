/**
 * @fileoverview Disallow `role="menu"`/`menubar` inside navigation. A menu is an application widget
 * with arrow-key semantics; site navigation is `<nav>` › `<ul>` › `<li>` › `<a>`.
 * @author tuomashatakka
 */
import { getAttributeValue, hasAncestor, tagName } from '../utils.mjs'


const MENU_ROLES = new Set([ 'menu', 'menubar', 'menuitem', 'menuitemcheckbox', 'menuitemradio' ])


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow menu roles for site navigation',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      navMenuRole: '`role="{{ role }}"` inside `<nav>` turns site navigation into an application menu with arrow-key semantics. Use `<nav>` › `<ul>` › `<li>` › `<a>`.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        const role = (getAttributeValue(node, 'role') || '').trim()

        if (!MENU_ROLES.has(role))
          return

        if (!hasAncestor(node, ancestor => tagName(ancestor) === 'nav'))
          return

        context.report({ node, messageId: 'navMenuRole', data: { role }})
      },
    }
  },
}
