/**
 * @fileoverview Disallow ARIA roles that duplicate a native HTML element. Native elements bring
 * the role, keyboard behaviour and focus handling for free; a role on a div does not.
 * @author tuomashatakka
 */
import { getAttributeValue, tagName } from '../utils.mjs'


const ROLE_ELEMENTS = {
  article:       { tags: [ 'article' ], element: '<article>' },
  banner:        { tags: [ 'header' ], element: '<header>' },
  button:        { tags: [ 'button' ], element: '<button type="button">' },
  caption:       { tags: [ 'caption' ], element: '<caption>' },
  cell:          { tags: [ 'td' ], element: '<td>' },
  checkbox:      { tags: [ 'input' ], element: '<input type="checkbox">' },
  columnheader:  { tags: [ 'th' ], element: '<th scope="col">' },
  combobox:      { tags: [ 'select', 'input' ], element: '<select>' },
  complementary: { tags: [ 'aside' ], element: '<aside>' },
  contentinfo:   { tags: [ 'footer' ], element: '<footer>' },
  definition:    { tags: [ 'dd' ], element: '<dd>' },
  dialog:        { tags: [ 'dialog' ], element: '<dialog>' },
  figure:        { tags: [ 'figure' ], element: '<figure>' },
  form:          { tags: [ 'form' ], element: '<form>' },
  group:         { tags: [ 'fieldset' ], element: '<fieldset>' },
  heading:       { tags: [ 'h1', 'h2', 'h3', 'h4', 'h5', 'h6' ], element: '<h1>–<h6>' },
  img:           { tags: [ 'img' ], element: '<img>' },
  link:          { tags: [ 'a' ], element: '<a href="/path">' },
  list:          { tags: [ 'ul', 'ol', 'menu' ], element: '<ul>' },
  listbox:       { tags: [ 'select' ], element: '<select>' },
  listitem:      { tags: [ 'li' ], element: '<li>' },
  main:          { tags: [ 'main' ], element: '<main>' },
  meter:         { tags: [ 'meter' ], element: '<meter>' },
  navigation:    { tags: [ 'nav' ], element: '<nav>' },
  progressbar:   { tags: [ 'progress' ], element: '<progress>' },
  radio:         { tags: [ 'input' ], element: '<input type="radio">' },
  radiogroup:    { tags: [ 'fieldset' ], element: '<fieldset>' },
  row:           { tags: [ 'tr' ], element: '<tr>' },
  rowheader:     { tags: [ 'th' ], element: '<th scope="row">' },
  search:        { tags: [ 'search' ], element: '<search>' },
  searchbox:     { tags: [ 'input' ], element: '<input type="search">' },
  separator:     { tags: [ 'hr' ], element: '<hr>' },
  slider:        { tags: [ 'input' ], element: '<input type="range">' },
  spinbutton:    { tags: [ 'input' ], element: '<input type="number">' },
  switch:        { tags: [ 'input' ], element: '<input type="checkbox">' },
  table:         { tags: [ 'table' ], element: '<table>' },
  term:          { tags: [ 'dt' ], element: '<dt>' },
  textbox:       { tags: [ 'input', 'textarea' ], element: '<textarea>' },
}

const NON_NATIVE_ROLES = new Set([ 'menu', 'menubar', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'tab', 'tablist', 'tabpanel', 'tree', 'treegrid', 'treeitem', 'grid', 'gridcell', 'toolbar' ])


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Disallow ARIA roles that duplicate a native HTML element',
      category:    'Accessibility',
      recommended: true,
    },
    schema:   [],
    messages: {
      nativeElement: '`role="{{ role }}"` re-implements {{ element }}. Use the native element: it is focusable, keyboard-operable and announced correctly.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        const role = (getAttributeValue(node, 'role') || '').trim().split(/\s+/)[0]

        if (!role || NON_NATIVE_ROLES.has(role))
          return

        const native = ROLE_ELEMENTS[role]

        if (!native || native.tags.includes(tagName(node)))
          return

        context.report({
          node,
          messageId: 'nativeElement',
          data:      { role, element: native.element },
        })
      },
    }
  },
}
