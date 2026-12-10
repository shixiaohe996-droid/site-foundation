import { APIError, type CollectionBeforeChangeHook, type Field } from 'payload'

/**
 * Health-claim gate. A document that talks about food and the body cannot be published
 * until someone has ticked this box after checking the wording rules in AGENTS.md.
 */
export const claimsReviewedField: Field = {
  name: 'claimsReviewed',
  type: 'checkbox',
  label: 'Health wording checked',
  defaultValue: false,
  admin: {
    position: 'sidebar',
    description:
      'Tick only after checking: no "treats / cures / prevents" disease language, only traditional-use and general wellness wording.',
  },
}

export const requireClaimsReview: CollectionBeforeChangeHook = ({ data }) => {
  if (data?._status === 'published' && !data?.claimsReviewed) {
    throw new APIError('Check the health wording and tick "Health wording checked" before publishing.', 400)
  }
  return data
}
