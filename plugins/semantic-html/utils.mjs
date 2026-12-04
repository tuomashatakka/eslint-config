/**
 * @fileoverview Shared helpers for semantic-html rules operating on the @html-eslint AST.
 * Elements are `Tag` nodes with `name`, `attributes` and `children`; comments, text and
 * tag parts are separate node types.
 */

export const HEADINGS = new Set([ 'h1', 'h2', 'h3', 'h4', 'h5', 'h6' ])

export const INTERACTIVE = new Set([
  'a',
  'audio',
  'button',
  'details',
  'input',
  'option',
  'select',
  'summary',
  'textarea',
  'video',
])

export const NON_INTERACTIVE = new Set([
  'article',
  'aside',
  'blockquote',
  'code',
  'dd',
  'div',
  'dl',
  'dt',
  'em',
  'figcaption',
  'figure',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'img',
  'li',
  'main',
  'nav',
  'ol',
  'p',
  'pre',
  'section',
  'span',
  'strong',
  'svg',
  'table',
  'tbody',
  'td',
  'tfoot',
  'th',
  'thead',
  'tr',
  'ul',
])

const INTERACTION_EVENT = /^on(?:click|dblclick|mouse(?:down|up|over|out|move|enter|leave)|pointer(?:down|up|over|out|move|enter|leave|cancel)|touch(?:start|end|move|cancel)|key(?:down|up|press))$/


export function tagName (node) {
  return node.type === 'Tag' ? node.name.toLowerCase() : null
}


export function getAttribute (node, name) {
  const wanted = name.toLowerCase()

  return node.attributes.find(attribute => attribute.key.value.toLowerCase() === wanted)
}


export function getAttributeValue (node, name) {
  const attribute = getAttribute(node, name)

  if (!attribute)
    return undefined

  return attribute.value ? attribute.value.value : ''
}


export function hasAttribute (node, name) {
  return Boolean(getAttribute(node, name))
}


export function classTokens (node) {
  const value = getAttributeValue(node, 'class')

  return value ? value.split(/\s+/).filter(Boolean) : []
}


/**
 * Every element below `node`, depth first, `node` excluded
 */
export function descendants (node) {
  const found = []

  for (const child of node.children || []) {
    if (child.type !== 'Tag')
      continue

    found.push(child)
    found.push(...descendants(child))
  }

  return found
}


export function textContent (node) {
  if (node.type === 'Text')
    return node.value

  if (node.type !== 'Tag')
    return ''

  return (node.children || []).map(textContent).join('')
}


export function ancestors (node) {
  const chain = []
  let current = node.parent

  while (current) {
    chain.push(current)
    current = current.parent
  }

  return chain
}


export function hasAncestor (node, predicate) {
  return ancestors(node).some(predicate)
}


export function isInteractiveHandler (name) {
  return INTERACTION_EVENT.test(name)
}


/**
 * Nearest preceding sibling element, ignoring whitespace-only text
 */
export function previousElement (node) {
  const siblings = node.parent ? node.parent.children || [] : []
  const index    = siblings.indexOf(node)

  for (let i = index - 1; i >= 0; i--) {
    const sibling = siblings[i]

    if (sibling.type === 'Tag')
      return sibling

    if (sibling.type === 'Text' && sibling.value.trim())
      return null
  }

  return null
}


/**
 * A heading that belongs directly to `section`: nested sections do not count
 */
export function hasOwnHeading (section) {
  return (section.children || []).some(child => {
    if (child.type !== 'Tag')
      return false

    const name = tagName(child)

    if (HEADINGS.has(name))
      return true

    return name === 'section' ? false : hasOwnHeading(child)
  })
}
