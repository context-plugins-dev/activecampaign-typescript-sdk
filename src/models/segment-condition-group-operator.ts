import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operator that combines the condition groups */
export const SegmentConditionGroupOperator = {
  And: "and",
  Or: "or",
} as const;
export type SegmentConditionGroupOperator =
  | (typeof SegmentConditionGroupOperator)[keyof typeof SegmentConditionGroupOperator]
  | (string & {});

export const segmentConditionGroupOperatorSchema: EnumSchema<SegmentConditionGroupOperator> =
  s.enumOf<SegmentConditionGroupOperator>(SegmentConditionGroupOperator);
