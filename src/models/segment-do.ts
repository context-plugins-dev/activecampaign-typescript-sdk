import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";
import { conditionDoInternalSchema, conditionDoSchema, type ConditionDo } from "./condition-do.js";
import { conditionGroupDoSchema, type ConditionGroupDo } from "./condition-group-do.js";
import {
  segmentConditionGroupOperatorSchema,
  type SegmentConditionGroupOperator,
} from "./segment-condition-group-operator.js";

export type SegmentDo = {
  createdDate?: string;
  meta?: Record<string, string>;
  /** The operator that combines the condition groups */
  segmentConditionGroupOperator: SegmentConditionGroupOperator;
  segmentConditionGroups: ConditionGroupDo[];
  segmentConditions: ConditionDo[];
  segmentHash?: string;
  segmentId?: string;
  /** The user that created this version of the segment */
  userId?: string;
  /**
   * Optional. Segments with this attribute are Saved Segments and will show up on the
   * /app/audiences page. Value must be unique. Can be defined at creation time, but cannot be added
   * to a Segment during an update operation
   */
  name?: string;
  /** Optional for Saved Segments */
  description?: string;
  category?: Category;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const segmentDoProperties: s.Shape<SegmentDo> = {
  createdDate: s.optional(s.string()),
  meta: s.optional(s.record(s.string(), s.string())),
  segmentConditionGroupOperator: segmentConditionGroupOperatorSchema,
  segmentConditionGroups: s.array(s.lazy(() => conditionGroupDoSchema)),
  segmentConditions: s.array(s.lazy(() => conditionDoInternalSchema)),
  segmentHash: s.optional(s.string()),
  segmentId: s.optional(s.string()),
  userId: s.optional(s.string()),
  name: s.optional(s.string()),
  description: s.optional(s.string()),
  category: s.optional(s.lazy(() => categorySchema)),
  _keysMap: {
    createdDate: "created_date",
    segmentConditionGroupOperator: "segment_condition_group_operator",
    segmentConditionGroups: "segment_condition_groups",
    segmentConditions: "segment_conditions",
    segmentHash: "segment_hash",
    segmentId: "segment_id",
    userId: "user_id",
  },
};

export const segmentDoInternalSchema: Schema<SegmentDo> = s.object<SegmentDo>(segmentDoProperties, {
  additionalProperties: s.json(),
});

export const segmentDoSchema: Schema<SegmentDo> = s.lazySchema(() =>
  s.object<SegmentDo>(
    {
      ...segmentDoProperties,
      segmentConditions: s.array(s.lazy(() => conditionDoSchema)),
      description: s.optional(s.string().check(s.maxLength(1000))),
    },
    { additionalProperties: s.json() },
  ),
);
