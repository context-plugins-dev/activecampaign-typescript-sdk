import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggregateDoInternalSchema, aggregateDoSchema, type AggregateDo } from "./aggregate-do.js";
import { fieldDoSchema, type FieldDo } from "./field-do.js";

export type ConditionDo = {
  /**
   * (Optional) AggregateDO allows for requiring a count of discrete matches against the simple
   * (non-aggregate part of a) condition before the entire condition is considered satisfied.
   */
  fieldAggregate?: AggregateDo;
  /**
   * Defines the fields, values, types, and their operators. These act as search criteria for the
   * Segment's condition.
   */
  fields: FieldDo[];
  /** Sha1 Hash of the Condition's simple logic and its aggregation logic */
  hash?: string;
  /** Sha1 Hash of the Condition's simple logic */
  hashSimple?: string;
  /** Numeric unique identifier for the Condition */
  id?: string;
  /** Name of the Object being evaluated @default "tag" */
  objectType?: "tag";
  /** Namespace of Object being evaluated @default "activecampaign" */
  sourceSystem?: "activecampaign";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conditionDoProperties: s.Shape<ConditionDo> = {
  fieldAggregate: s.optional(s.lazy(() => aggregateDoInternalSchema)),
  fields: s.array(s.lazy(() => fieldDoSchema)),
  hash: s.optional(s.string()),
  hashSimple: s.optional(s.string()),
  id: s.optional(s.string()),
  objectType: s.defaulted(s.literal("tag"), "tag"),
  sourceSystem: s.defaulted(s.literal("activecampaign"), "activecampaign"),
  _keysMap: {
    fieldAggregate: "field_aggregate",
    hashSimple: "hash_simple",
    objectType: "object_type",
    sourceSystem: "source_system",
  },
};

export const conditionDoInternalSchema: Schema<ConditionDo> = s.object<ConditionDo>(conditionDoProperties, {
  additionalProperties: s.json(),
});

export const conditionDoSchema: Schema<ConditionDo> = s.lazySchema(() =>
  s.object<ConditionDo>(
    {
      ...conditionDoProperties,
      fieldAggregate: s.optional(s.lazy(() => aggregateDoSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
