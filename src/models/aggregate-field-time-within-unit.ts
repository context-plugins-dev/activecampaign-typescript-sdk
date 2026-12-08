import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Look for aggregations within the aggregate_field_time_within_value with units equal to this
 * value. Not required if `aggregate_field_operator` is empty. If empty when
 * `aggregate_field_operator` is not empty, "days" will be assumed.
 */
export const AggregateFieldTimeWithinUnit = {
  Hours: "hours",
  Days: "days",
  Weeks: "weeks",
  Months: "months",
  Member: "",
} as const;
export type AggregateFieldTimeWithinUnit =
  | (typeof AggregateFieldTimeWithinUnit)[keyof typeof AggregateFieldTimeWithinUnit]
  | (string & {});

export const aggregateFieldTimeWithinUnitSchema: EnumSchema<AggregateFieldTimeWithinUnit> =
  s.enumOf<AggregateFieldTimeWithinUnit>(AggregateFieldTimeWithinUnit);
