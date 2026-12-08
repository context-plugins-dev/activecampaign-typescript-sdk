import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionDoInternalSchema, conditionDoSchema, type ConditionDo } from "./condition-do.js";
import { conditionGroupDoSchema, type ConditionGroupDo } from "./condition-group-do.js";
import { groupOperatorSchema, type GroupOperator } from "./group-operator.js";
import { segmentRelationshipSchema, type SegmentRelationship } from "./segment-relationship.js";

export type AdditionalCriteriaDo = {
  /** Value to inject for any FieldDO's that have external set to `True` */
  externalId?: string;
  /** Maximum number of matches in the result-set */
  limit?: number;
  /**
   * Used to determine how the conditions should be conjoined with the segment conditions. Only
   * required when OR'ing such that: `thisAdditionalCriteriaCondition or theSegmentConditions
   */
  segmentRelationship?: SegmentRelationship;
  conditions: ConditionDo;
  conditionGroups?: ConditionGroupDo;
  groupOperator: GroupOperator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const additionalCriteriaDoProperties: s.Shape<AdditionalCriteriaDo> = {
  externalId: s.optional(s.string()),
  limit: s.optional(s.int()),
  segmentRelationship: s.optional(s.lazy(() => segmentRelationshipSchema)),
  conditions: conditionDoInternalSchema,
  conditionGroups: s.optional(s.lazy(() => conditionGroupDoSchema)),
  groupOperator: groupOperatorSchema,
  _keysMap: {
    externalId: "external_id",
    segmentRelationship: "segment_relationship",
    conditionGroups: "condition_groups",
    groupOperator: "group_operator",
  },
};

export const additionalCriteriaDoInternalSchema: Schema<AdditionalCriteriaDo> =
  s.object<AdditionalCriteriaDo>(additionalCriteriaDoProperties, { additionalProperties: s.json() });

export const additionalCriteriaDoSchema: Schema<AdditionalCriteriaDo> = s.lazySchema(() =>
  s.object<AdditionalCriteriaDo>(
    {
      ...additionalCriteriaDoProperties,
      limit: s.optional(s.int().check(s.gte(1), s.lte(10000))),
      conditions: conditionDoSchema,
    },
    { additionalProperties: s.json() },
  ),
);
