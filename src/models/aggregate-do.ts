import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { aggFieldDoSchema, type AggFieldDo } from "./agg-field-do.js";
import { aggregateFieldOperatorSchema, type AggregateFieldOperator } from "./aggregate-field-operator.js";
import {
  AggregateFieldTimeWithinUnit,
  aggregateFieldTimeWithinUnitSchema,
} from "./aggregate-field-time-within-unit.js";

/**
 * (Optional) AggregateDO allows for requiring a count of discrete matches against the simple
 * (non-aggregate part of a) condition before the entire condition is considered satisfied.
 */
export type AggregateDo = {
  /**
   * Compares the aggregate count of occurrences to the value of the `aggregate_field_value` field.
   * Description of Values:
   * * "" - Entire AggregateDO object will be ignored
   * * "between" - Aggregate must be between `aggregate_field_start_value` and
   *   `aggregate_field_end_value`
   * * "most_recent" - Only the most recent record of the given SourceObject type will be looked at.
   * * "all" - All records of the given SourceObject type will considered.
   * * "" - aggregation is ignored "aggregate_most_recent_field" is required if "most_recent" is
   *   used.
   * * All other values relate directly to only the aggregate_field_value field
   */
  aggregateFieldOperator?: AggregateFieldOperator;
  aggregateFieldStartValue?: string;
  aggregateFieldEndValue?: string;
  aggregateFieldValue?: string;
  /**
   * Look for aggregations within the aggregate_field_time_within_value with units equal to this
   * value. Not required if `aggregate_field_operator` is empty. If empty when
   * `aggregate_field_operator` is not empty, "days" will be assumed.
   *
   * @default AggregateFieldTimeWithinUnit.Days
   */
  aggregateFieldTimeWithinUnit?: AggregateFieldTimeWithinUnit;
  /**
   * Number of aggregate_field_time_within_unit to look for aggregations within. Not required if
   * `aggregate_field_operator` is empty. When `aggregate_field_operator` is not empty, value must
   * be greater than 0 and less than or equal to the maximum value for the unit specified, which are
   * as follows:
   * * hours - 2160
   * * days - 90
   * * weeks - 13
   * * months - 3
   */
  aggregateFieldTimeWithinValue?: number;
  /**
   * Required if the aggregate objects is using the "most_recent" operator. This AggFieldDO defines
   * the query logic that the most recent object must satisfy. When this field is present, the
   * ConditionDO.fields attribute is used to specify the requirements prior to selecting the most
   * recent record.
   */
  aggregateMostRecentField?: AggFieldDo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const aggregateDoProperties: s.Shape<AggregateDo> = {
  aggregateFieldOperator: s.optional(s.lazy(() => aggregateFieldOperatorSchema)),
  aggregateFieldStartValue: s.optional(s.string()),
  aggregateFieldEndValue: s.optional(s.string()),
  aggregateFieldValue: s.optional(s.string()),
  aggregateFieldTimeWithinUnit: s.defaulted(
    aggregateFieldTimeWithinUnitSchema,
    AggregateFieldTimeWithinUnit.Days,
  ),
  aggregateFieldTimeWithinValue: s.optional(s.int()),
  aggregateMostRecentField: s.optional(s.lazy(() => aggFieldDoSchema)),
  _keysMap: {
    aggregateFieldOperator: "aggregate_field_operator",
    aggregateFieldStartValue: "aggregate_field_start_value",
    aggregateFieldEndValue: "aggregate_field_end_value",
    aggregateFieldValue: "aggregate_field_value",
    aggregateFieldTimeWithinUnit: "aggregate_field_time_within_unit",
    aggregateFieldTimeWithinValue: "aggregate_field_time_within_value",
    aggregateMostRecentField: "aggregate_most_recent_field",
  },
};

export const aggregateDoInternalSchema: Schema<AggregateDo> = s.object<AggregateDo>(aggregateDoProperties, {
  additionalProperties: s.json(),
});

export const aggregateDoSchema: Schema<AggregateDo> = s.lazySchema(() =>
  s.object<AggregateDo>(
    {
      ...aggregateDoProperties,
      aggregateFieldTimeWithinValue: s.optional(s.int().check(s.lte(2160))),
    },
    { additionalProperties: s.json() },
  ),
);
