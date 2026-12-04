/**
 * @fileoverview Semantic HTML rules: native elements before divs, real semantics before ARIA,
 * and the platform before JavaScript. Mirrors the decision rules in the semantic-html skill.
 */
import noAriaLabelOnGeneric from './rules/no-aria-label-on-generic.mjs'
import noBulletText from './rules/no-bullet-text.mjs'
import noConsecutiveBr from './rules/no-consecutive-br.mjs'
import noEmptyLink from './rules/no-empty-link.mjs'
import noLandmarkClass from './rules/no-landmark-class.mjs'
import noLayoutTable from './rules/no-layout-table.mjs'
import noNavMenuRole from './rules/no-nav-menu-role.mjs'
import noNavigatingButton from './rules/no-navigating-button.mjs'
import noNonInteractiveHandler from './rules/no-non-interactive-handler.mjs'
import noRoleNativeElement from './rules/no-role-native-element.mjs'
import noVagueLinkText from './rules/no-vague-link-text.mjs'
import preferInputType from './rules/prefer-input-type.mjs'
import preferSemanticText from './rules/prefer-semantic-text.mjs'
import requireAccessibleName from './rules/require-accessible-name.mjs'
import requireGroupLegend from './rules/require-group-legend.mjs'
import requireSectionHeading from './rules/require-section-heading.mjs'


export const rules = {
  'no-aria-label-on-generic':   noAriaLabelOnGeneric,
  'no-bullet-text':             noBulletText,
  'no-consecutive-br':          noConsecutiveBr,
  'no-empty-link':              noEmptyLink,
  'no-landmark-class':          noLandmarkClass,
  'no-layout-table':            noLayoutTable,
  'no-nav-menu-role':           noNavMenuRole,
  'no-navigating-button':       noNavigatingButton,
  'no-non-interactive-handler': noNonInteractiveHandler,
  'no-role-native-element':     noRoleNativeElement,
  'no-vague-link-text':         noVagueLinkText,
  'prefer-input-type':          preferInputType,
  'prefer-semantic-text':       preferSemanticText,
  'require-accessible-name':    requireAccessibleName,
  'require-group-legend':       requireGroupLegend,
  'require-section-heading':    requireSectionHeading,
}


export default { rules }
