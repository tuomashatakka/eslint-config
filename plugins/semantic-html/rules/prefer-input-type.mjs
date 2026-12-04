/**
 * @fileoverview Prefer the specific input type over `type="text"`. Email, telephone, URL, date,
 * password, search and number fields bring their keyboard, autofill and validation for free.
 * @author tuomashatakka
 */
import { getAttribute, getAttributeValue, tagName } from '../utils.mjs'


const HINTS = [
  [ /e-?mail/, 'email' ],
  [ /(?:^|[^a-z])(?:tel|telephone|phone|mobile)(?:[^a-z]|$)/, 'tel' ],
  [ /(?:url|website|homepage|webpage)/, 'url' ],
  [ /password|passwd/, 'password' ],
  [ /(?:^|[^a-z])(?:search|query|q)(?:[^a-z]|$)/, 'search' ],
  [ /(?:date|birthday|birthdate|dob)/, 'date' ],
  [ /(?:^|[^a-z])(?:number|quantity|qty|age|count)(?:[^a-z]|$)/, 'number' ],
]

const AUTOCOMPLETE = {
  email: 'email',
  tel:   'tel',
  url:   'url',
}


function hintFor (node) {
  const autocomplete = (getAttributeValue(node, 'autocomplete') || '').toLowerCase()

  if (AUTOCOMPLETE[autocomplete])
    return AUTOCOMPLETE[autocomplete]

  const clue = [ 'name', 'id', 'placeholder' ]
    .map(attribute => getAttributeValue(node, attribute) || '')
    .join(' ')
    .toLowerCase()

  const match = HINTS.find(([ pattern ]) => pattern.test(clue))

  return match ? match[1] : null
}


/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Prefer specific input types over text',
      category:    'Best Practices',
      recommended: true,
    },
    fixable:  'code',
    schema:   [],
    messages: {
      preferType: 'This field looks like a `{{ type }}` input. Use `type="{{ type }}"` to get the matching keyboard, validation and autofill.',
    },
  },
  create (context) {
    return {
      Tag (node) {
        if (tagName(node) !== 'input')
          return

        const type = (getAttributeValue(node, 'type') || '').toLowerCase()

        if (type && type !== 'text')
          return

        const replacement = hintFor(node)

        if (!replacement)
          return

        const attribute = getAttribute(node, 'type')

        context.report({
          node,
          messageId: 'preferType',
          data:      { type: replacement },
          fix (fixer) {
            if (attribute)
              return fixer.replaceText(attribute, `type="${replacement}"`)

            return fixer.insertTextBefore(node.openEnd, ` type="${replacement}"`)
          },
        })
      },
    }
  },
}
