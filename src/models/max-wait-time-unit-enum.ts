import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * * `SECOND` - Second
 * * `MINUTE` - Minute
 * * `HOUR` - Hour
 * * `DAY` - Day
 */
export const MaxWaitTimeUnitEnum = {
  Second: "SECOND",
  Minute: "MINUTE",
  Hour: "HOUR",
  Day: "DAY",
} as const;
export type MaxWaitTimeUnitEnum =
  | (typeof MaxWaitTimeUnitEnum)[keyof typeof MaxWaitTimeUnitEnum]
  | (string & {});

export const maxWaitTimeUnitEnumSchema: EnumSchema<MaxWaitTimeUnitEnum> =
  s.enumOf<MaxWaitTimeUnitEnum>(MaxWaitTimeUnitEnum);
