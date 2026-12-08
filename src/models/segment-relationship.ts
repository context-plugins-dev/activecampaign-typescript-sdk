import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Used to determine how the conditions should be conjoined with the segment conditions. Only
 * required when OR'ing such that: `thisAdditionalCriteriaCondition or theSegmentConditions
 */
export const SegmentRelationship = {
  Or: "or",
} as const;
export type SegmentRelationship =
  | (typeof SegmentRelationship)[keyof typeof SegmentRelationship]
  | (string & {});

export const segmentRelationshipSchema: EnumSchema<SegmentRelationship> =
  s.enumOf<SegmentRelationship>(SegmentRelationship);
